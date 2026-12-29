# AVIK Apps Showcase

A data-driven React + TypeScript + Vite Liquid Glass showcase for AVIK applications:

- `/` — all applications
- `/nxoff` — NxOff offline Android AI showcase and official APK
- `/dhunlo` — Dhunlo Android music app showcase and APK download
- `/apps/tracci` — TRACCI goal-execution showcase
- `/apps/ultron` — ULTRON AI interface showcase
- `/apps/twiggy-genie` — Twiggy Genie MCP product showcase

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Keep the detected Vite settings.
4. Deploy.

`vercel.json` is included so every app route works after refresh and when shared directly.

## NxOff official links

The NxOff page already links to:

- GitHub: https://github.com/avirallchaudhary/NxOff
- Official v1.0.0 Android arm64 APK: https://github.com/avirallchaudhary/NxOff/releases/download/v1.0.0/NxOff-v1.0.0-android-arm64-qa.apk

To change them later, edit `src/config.ts`.

## Screenshots and logo

The NxOff screenshots and Dhunlo logo are embedded in `src/assets.ts`, so the repository stays self-contained and deploy-ready without separate binary uploads.

## Notes

- Dhunlo is described as an enhanced/rebranded Metrolist fork with GPL-3.0 attribution.
- The private Dhunlo web app link is intentionally not included.


## Add a future application

Open `src/apps.ts` and add one object to the `apps` array:

```ts
{
  slug: 'my-new-app',
  name: 'My New App',
  category: 'Category · Platform',
  tagline: 'One clear line.',
  summary: 'Short home-card summary.',
  description: 'Longer detail-page description.',
  status: 'Live',
  accent: 'cyan',
  highlights: [
    { title: 'Feature', text: 'What it does.' },
  ],
  tech: ['React', 'TypeScript'],
  stats: [
    { value: 'v1.0.0', label: 'Current release' },
  ],
  links: [
    { label: 'Open app', href: 'https://example.com', primary: true },
  ],
}
```

The home card, footer link and `/apps/my-new-app` detail page are created automatically. No routing or page component change is needed.
