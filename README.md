# SW.ARM Investor Website

Independent early-stage investor website for **SW.ARM** (*Intelligence in Motion*), built with Astro and TypeScript.

- Editable site: branch `main` of <https://github.com/rsakthik/swarm-site>
- Published output: branch `gh-pages` of the same repository
- Published URL: <https://rsakthik.github.io/swarm-site/>
- Customer demo: `public/onboarding/`, published at `/swarm-site/onboarding/` and not linked from the main page

## Commands

```powershell
npm install
npm run dev
npm run check
npm run build
npm run preview
```

## Publishing

1. Make the change on `main` and run `npm run check` and `npm run build`.
2. Check that `dist/` contains `index.html`, `.nojekyll` and the `onboarding` folder.
3. Replace everything on `gh-pages` with the contents of `dist/`, through a pull request into `gh-pages`. Merging it updates the live site.

## Configuration

All copy, founder biography, contact links, and fundraising details live in `src/config/siteContent.ts`.
Missing founder details are left as `null` until supplied.

## Copyright

© 2026 SW.ARM. All rights reserved. Unauthorized reproduction, distribution, modification, or commercial use of proprietary software, designs, documentation, and visual assets is prohibited without prior written permission.
