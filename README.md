# Lietuvių A2 — one-card PWA prototype

A deliberately small public prototype containing one Lithuanian vocabulary card: **vanduo** (water).

## Features

- Responsive single-card layout for mobile.
- Noun forms: *vanduo, vandens, vandenį, vandenys*.
- A1/A2-level example sentences with Russian translations.
- Lithuanian pronunciation through the browser Web Speech API.
- Prefers locally installed Lithuanian Android voices.
- PWA manifest and service worker for installability and offline shell caching.
- No analytics, backend, API keys, or third-party runtime dependencies.

## GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy-pages.yml` deploys the repository root on every push to `main`.

In GitHub, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source if it is not selected automatically.

After the workflow succeeds, the site should be available at:

`https://marno-t.github.io/lt-a2-test/`

## Test on Android

1. Open the published URL in Chrome.
2. Allow the page to load once while online.
3. Check that the voice selector finds an installed Lithuanian voice (`lt-LT` or `lt_LT`).
4. Tap a play icon or **Проверить голос**.
5. Use Chrome's menu → **Install app** / **Add to Home screen**.

The browser's Web Speech voice availability depends on the voices installed on the device. Offline pronunciation is not guaranteed by the PWA cache; it depends on Android's speech engine and whether the selected voice supports offline use.

## Privacy

The app does not collect or transmit user data. All content is static and publicly visible in this repository.