# AVIK Apps Showcase

Liquid Glass showcase website for applications built by AVIK.

Live: https://avik-showcase.vercel.app/

## Final design

- Crystal A logo for AVIK Apps
- Liquid Glass interface with a dark violet, blue and cyan theme
- Header: All Apps, Portfolio, GitHub and LinkedIn
- Footer: AVIK, Portfolio, GitHub and LinkedIn
- Hero line: Not aesthetic for sure...

## Applications

- **NxOff** — offline AI for Android, with official APK and GitHub links
- **DHUNLO** — Liquid Glass music experience, with APK and GitHub links
- **TRACCI** — goal execution with Goal Tree, direct APK download, web version and GitHub
- **ULTRON** — AI interface with voice, gesture control and an animated orb
- **Twiggy Genie** — MCP food-ordering agent with the original Twiggy Genie logo and food visuals

Every application page includes a Back to home button.

## Add a future application

Add one object to `src/apps.ts`. The home card, footer-safe app data and `/apps/<slug>` detail page are generated automatically.

```ts
{
  slug: 'new-app',
  name: 'New App',
  category: 'Category',
  tagline: 'Short tagline.',
  summary: 'Short home-card summary.',
  description: 'Longer detail-page description.',
  status: 'Current status',
  accent: 'violet',
  image: 'https://example.com/screenshot.png',
  imageAlt: 'New App screenshot',
  imageStyle: 'wide',
  stats: [
    { value: '1.0', label: 'Version' },
  ],
  features: [
    { title: 'Feature', text: 'What it does.' },
  ],
  tech: ['React', 'TypeScript'],
  links: [
    { label: 'Open app', href: 'https://example.com/', primary: true },
    { label: 'View GitHub', href: 'https://github.com/avirallchaudhary' },
  ],
}
```

For a direct APK download, use the release asset URL as a primary link:

```ts
{ label: 'Download APK', href: 'https://github.com/owner/repo/releases/download/v1.0.0/app.apk', primary: true }
```

## Development

```bash
npm install
npm run dev
npm run build
```

## Deployment

- Framework preset: Vite
- Root directory: `./`
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

## Notes

- DHUNLO is an enhanced and rebranded fork based on Metrolist, distributed under GPL-3.0 with upstream attribution preserved.
- The private Dhunlo web-app link is intentionally not included in this public showcase.
- Screenshots and the Crystal A logo are embedded in `src/assets.ts` so the repository snapshot remains self-contained.
