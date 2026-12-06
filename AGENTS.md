<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Keep the practice overview in a browser-safe presentation component on the homepage, with `#practice` as its anchor; Explore navigation should scroll to the visible details without a separate page or data service.
- Mount the disclaimer in the shared root as a hydration-safe controlled alert dialog; this covers direct page visits and keeps acknowledgement across in-app navigation without storing visitor data.
- Share disclaimer acknowledgement through a root context and gate entrance animations and reveal observers on it, so motion starts only after agreement.
- Use the shared browser-safe Reveal component for scroll entrances across sections; it respects disclaimer acknowledgement and reduced-motion preferences to keep motion consistent.
- Reveal sections slightly before they enter the viewport and animate only opacity and transforms; this avoids late blank cards and clipped lettering while scrolling.
- Keep the presentation-only team roster in a browser-safe module so member roles can be tested independently of routing.
- Keep strike audio in a browser-safe utility initialized by the disclaimer agreement gesture; this unlocks playback without SSR side effects or storing visitor settings.
- Drive the silver gavel's swing from smoothed scroll progress and trigger sound, shockwave and writing on the impact crossing only; this keeps the effects synchronized and avoids repeated sound during small scroll changes.
