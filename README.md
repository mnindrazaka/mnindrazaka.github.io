# mnindrazaka.github.io

The personal site of M. Nindra Zaka, product engineer: https://mnindrazaka.github.io

Built with TanStack Start, React and Tailwind CSS. Every page is prerendered to static files.

## Run it

```bash
yarn install
yarn dev
```

The site opens at http://localhost:3000.

## Change the content

| Content | File |
|---|---|
| Projects and case studies | `src/data/project.ts` |
| How I decide | `src/data/decision.ts` |
| Experience | `src/data/experience.ts` |
| Hero, about and contact text | `src/screens/HomeScreen/` |
| Screenshots and photos | `public/` |

Writing comes from Substack. `yarn build` refreshes `src/data/notes.json` first and keeps the saved copy if Substack can't be reached. Run `yarn fetch-notes` to refresh it by hand.

## Check and publish

```bash
yarn lint
yarn build
yarn preview
```

Pushing to `main` deploys the site to GitHub Pages.
