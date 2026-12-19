# TV Experience Demo — Fire TV APK

This is an installable Android TV shell of the existing UI, not the official Amazon Prime Video app. The same TanStack route tree, pages, artwork, and shared styles are bundled in the APK. No website publication is needed. Verified artwork is included locally, so compilation does not depend on an image service and the demo runs offline after installation. Streaming, purchases, and live schedules remain mockups.

## Download
Open this repository's **Actions → Build Fire TV APK**, choose the latest successful run, and download **TV-Experience-Fire-TV-APK** under Artifacts. Unzip it to obtain **TV-Experience-Fire-TV.apk**. Artifacts require GitHub sign-in; this is not a direct Downloader URL. The workflow can also be started with **Run workflow**.

## Install on your Fire TV
1. On Fire TV, enable Developer Options by opening **Settings → My Fire TV → About**, selecting the device name seven times if Developer Options is hidden.
2. Enable **ADB Debugging** in Developer Options. Only enable it on your trusted local network.
3. Find the Fire TV's IP address under **About → Network**.
4. Install Android platform-tools on your computer, then run:
   ```sh
   adb connect YOUR_FIRE_TV_IP:5555
   adb install -r TV-Experience-Fire-TV.apk
   ```
5. Accept the debugging prompt on the TV. Open **TV Experience Demo** from Apps or Settings → Applications → Manage Installed Applications.
6. Turn ADB debugging off when finished.

For a phone-only transfer, use a trusted file-transfer app you already use to copy the extracted APK to the Fire TV, then allow that app to install unknown apps and open the APK. No public APK hosting is configured here.

## Controls
Use the remote direction ring to move between controls, Select to open pages or title details, and Back to close details or go back a page. Back on Home exits. Focused search uses the Android on-screen keyboard. The full 1280px desktop layout scales to the TV's display.

## Development
The APK build uses verified original public images from `android/web/artwork-sources.json`, packaged in `android/web/artwork-bundle.json.gz`, rather than authenticated preview links or live CDN downloads. Existing CDN pointers remain unchanged for the website.

```sh
bun install --frozen-lockfile
bunx vite build --config android/web/vite.config.ts
gradle -p android assembleDebug
```
Java 17, Gradle 8.9, and Android SDK 35 are needed for the Android step. The workflow installs these. The APK uses Android's demo/debug signing key: it is for personal sideloading, not app-store submission. Different clean builds may need uninstalling the previous demo before installing the next; uninstalling removes its app data. A persistent private release key is intentionally not committed.

Fire OS/Android devices with compatible WebViews are the target. This has not been exercised on a physical Fire Stick; very old WebViews may lack required JavaScript support. Devices running the newer non-Android Vega OS cannot install Android APKs. If install is blocked, check the device's OS first.
