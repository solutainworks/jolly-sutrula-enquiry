# RailDate PWA — Jolly Sutrula website deployment

## Package contents
- `index.html` — the complete RailDate application.
- `manifest.webmanifest` — installable app name, icons and standalone display mode.
- `sw.js` — service worker for app-shell caching and offline navigation fallback.
- `icons/` — 192px, 512px, maskable and Apple touch icons.

## Deploy under the Jolly Sutrula website
Upload the **contents** of this folder into a public folder such as:

`public_html/raildate/`

The deployed URLs should be:
- `https://www.jollysutrula.com/raildate/`
- `https://www.jollysutrula.com/raildate/manifest.webmanifest`
- `https://www.jollysutrula.com/raildate/sw.js`
- `https://www.jollysutrula.com/raildate/icons/raildate-192.png`
- `https://www.jollysutrula.com/raildate/icons/raildate-512.png`

Keep the folder structure intact. The service worker is scoped to `/raildate/`, so it does not control the rest of the Jolly Sutrula website.

## Add a link on the Jolly Sutrula website
Add a button/card in the website navigation or tools section that points to:

`https://www.jollysutrula.com/raildate/`

Example HTML:

```html
<a href="/raildate/" class="raildate-link">
  <span>RailDate</span>
  <small>Train booking date planner</small>
  <strong>Open app</strong>
</a>
```

When a mobile visitor opens that link, RailDate displays an install welcome sheet:
- Android: uses the browser's native installation confirmation when it is available. If not yet available, it shows Chrome's menu → Install app / Add to Home screen instructions.
- iPhone/iPad: explains Safari → Share → Add to Home Screen → Open as Web App → Add.

There is also an **Install app** action in Settings, so users can open the instructions later.

## Hosting requirements
1. Serve RailDate over **HTTPS**. Service workers and secure PWA installation require a secure context.
2. Ensure `manifest.webmanifest` is served as `application/manifest+json` or `application/json`.
3. Keep `sw.js` and `icons/` in the same `/raildate/` folder.
4. Do not rename `index.html`, `manifest.webmanifest`, `sw.js` or the `icons` directory unless you update their references.
5. Browser installation always requires user confirmation. A website cannot silently install an app.

## Important notes
- This is a **Progressive Web App (PWA)**. It installs to the home screen and opens in a standalone app-style window; it is not a Play Store APK or App Store IPA.
- On iPhone, installation is performed through Safari's Add to Home Screen flow.
- Existing reminders and preferences are stored locally on each device/browser. Clearing browser site data can remove locally stored reminders.
- The service worker caches the app shell for offline relaunch after the first successful online load. External fonts and icon font resources may still need an internet connection if not already cached.
