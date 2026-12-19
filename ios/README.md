# TV Experience Demo — iPhone and iPad IPA

An installable shell of the existing UI for personal sideloading, not the official Amazon Prime Video app. The same TanStack route tree, pages, artwork, and styles are bundled inside the app, so it runs offline. Streaming, purchases, and live schedules remain mockups.

## Build
**Actions → Build iPhone IPA** compiles `TV-Experience-iOS.ipa` on a macOS runner. The IPA carries only a placeholder signature: iOS will not install it until a sideloading tool signs it.

## Install
1. Download the IPA to a Mac or Windows PC.
2. Open Sideloadly (or AltStore), connect the iPhone or iPad by cable, choose the IPA, and sign in with an Apple ID.
3. On the device, trust the Apple ID under **Settings → General → VPN & Device Management**, and turn on **Developer Mode** under **Settings → Privacy & Security** when iOS asks.

Apps signed with a free Apple ID stop opening after 7 days and need re-signing. iOS 16 or newer is required.

## Development
```sh
bun install --frozen-lockfile
bunx vite build --config ios/web/vite.config.ts
```
`ios/App/App.swift` is compiled directly with `swiftc` in the workflow; there is no Xcode project. It serves `web/` from the app bundle on a private `tvdemo://` address and blocks every other address. Artwork comes from the same verified bundle as the Fire TV build.
