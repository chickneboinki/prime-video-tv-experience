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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## App structure
- Keep shared TV navigation in the root layout and reusable browsing views in `src/components/prime`; each content section has its own TanStack route so navigation and deep links remain independent.
- Use a static catalog with CDN asset pointers for this UI mockup; do not imply playable films, live streams, or real subscription purchases.
- Keep the Fire TV shell under `android/`, reusing `src/router.tsx` and the generated route tree in its standalone Vite entry; do not duplicate pages or introduce another router, so TV and web remain visually aligned.
- Compile the personal sideload APK through GitHub Actions with local bundled UI and a restricted HTTPS WebView origin; no native JS bridge or repository credentials are exposed to the APK.
- Keep the iPhone/iPad sideload shell under `ios/`, mirroring the Fire TV shell: a standalone Vite entry that reuses `src/router.tsx` and the generated route tree, and one Swift file compiled with `swiftc` on a GitHub Actions macOS runner into an unsigned IPA; no Xcode project, native bridge or signing credentials, so the pages stay shared and nothing secret lives in the repo.
