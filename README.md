# Westbridge Wallet Demo

Fictional university wallet PWA demonstrating animated CSS gradients, mobile UI and offline support. The names, cards and code are for demonstration only.

## Run locally

From the project directory, serve the checked-in site:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000>. To test offline, let the initial visit finish and wait for the service worker to control the page. Then set the browser offline and reload.

## Edit the wallet

Student data and copy live in `src/wallet-config.ts`. The animated conic gradient is in `styles.css`; adjust `--ring-duration` to change its speed. The ring is static when the system preference for reduced motion is enabled.

The React source in `src/` builds into the checked-in `app.js`:

```sh
npm ci
npm run build
```

Commit the updated bundle with any source changes. For each release that changes cached files, increment the version in `sw.js`. If you add a runtime asset, add it to the service worker's precache list. After an update, close all open wallet tabs or windows and reopen the wallet to switch to the new cached release.

## Deploy to GitHub Pages

In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save. Serve over HTTPS so the browser can register the service worker. [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Install on iPhone

1. Open the deployed GitHub Pages URL in Safari.
2. Tap **Share**.
3. Choose **Add to Home Screen**.
4. Turn on **Open as Web App** if it appears.
5. Tap **Add**.
6. Open **WB Demo** from the home screen. It should launch without the normal Safari navigation controls.

Open the installed app online once so it can cache its files. Then close it, turn on Airplane Mode, make sure Wi-Fi is off, and launch it again from the home screen. [Apple's Safari installation guide](https://support.apple.com/guide/iphone/iphea86e5236/ios)
