// Audio is created only from the agreement gesture, never during SSR.
export function createGavelAudio() {
  if (typeof window === "undefined" || !window.AudioContext) return null;
  const context = new window.AudioContext();
  void context.resume().catch(() => {});
  const silent = context.createBufferSource();
  silent.buffer = context.createBuffer(1, 1, context.sampleRate);
  silent.connect(context.destination);
  silent.start();
  return {
    play() {
      if (context.state !== "running") { void context.resume().catch(() => {}); return; }
      const now = context.currentTime;
      const master = context.createGain();
      master.gain.value = 0.35;
      master.connect(context.destination);
      const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * 0.09), context.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = (Math.random() * 2 - 1) * Math.exp(-i / (context.sampleRate * 0.014));
      const noise = context.createBufferSource();
      noise.buffer = buffer;
      const filter = context.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 2600;
      noise.connect(filter).connect(master);
      noise.start(now);
      [145, 580, 1160, 1930].forEach((frequency, index) => {
        const tone = context.createOscillator();
        const envelope = context.createGain();
        tone.frequency.setValueAtTime(frequency, now);
        tone.frequency.exponentialRampToValueAtTime(frequency * 0.96, now + 0.4);
        envelope.gain.setValueAtTime(index === 0 ? 0.65 : 0.16 / index, now);
        envelope.gain.exponentialRampToValueAtTime(0.001, now + (index === 0 ? 0.22 : 0.75));
        tone.connect(envelope).connect(master);
        tone.start(now);
        tone.stop(now + 0.8);
      });
      setTimeout(() => master.disconnect(), 1000);
    },
    close() { void context.close().catch(() => {}); },
  };
}
