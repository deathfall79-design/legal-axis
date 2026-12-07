import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

type Asset = { url: string; original_filename: string };

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { asset: Asset };

/**
 * Renders an uploaded image so it works on any host.
 * 1. Tries a self-hosted copy at /images/<original_filename> (served from public/images).
 * 2. Falls back to the Lovable-hosted URL (works inside the Lovable editor/preview).
 * 3. If neither loads, hides the image instead of showing a broken-image icon.
 */
export function AssetImage({ asset, style, onError, ...props }: Props) {
  const sources = [`/images/${asset.original_filename}`, asset.url];
  const [index, setIndex] = useState(0);
  const ref = useRef<HTMLImageElement>(null);

  const next = () => setIndex((i) => i + 1);

  // An image can fail before hydration attaches onError; detect that case on mount.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) next();
  }, [index]);

  const failed = index >= sources.length;
  return (
    <img
      {...props}
      ref={ref}
      src={sources[Math.min(index, sources.length - 1)]}
      style={failed ? { ...style, visibility: "hidden" } : style}
      onError={(e) => { onError?.(e); if (!failed) next(); }}
    />
  );
}
