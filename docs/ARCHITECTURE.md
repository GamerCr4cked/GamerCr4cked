# Portfolio site architecture

This repository serves two purposes: the root README is the GitHub profile README, and the Astro application in src/ is the personal portfolio website.

## Stack

- Astro 7 with static output
- TypeScript
- Tailwind CSS 4 through the Vite plugin
- Node.js 24 (selected by .nvmrc)
- No client-side framework; pages are rendered as Astro components with a small TypeScript navigation script

## Source layout

| Path | Responsibility |
| --- | --- |
| src/pages/ | File-based routes: home, about, projects, skills, contact, 404, sitemap |
| src/components/ | Shared page layout, header, footer, and project cards |
| src/data/projects.ts | Typed source of truth for the project catalogue |
| src/styles/global.css | Global design tokens, typography, layout, and responsive styles |
| src/scripts/navigation.ts | Small client-side mobile navigation behaviour |
| public/images/ | Site identity and project imagery served unchanged |
| public/assets/icons/ | Favicon and static icon assets |
| astro.config.mjs | Canonical site URL and Tailwind Vite integration |
| package.json | Runtime requirements and development/build scripts |
| .nvmrc | Local/CI Node.js major version |

## Routes

- / — introduction and featured projects
- /about/ — background and profile
- /projects/ — full project catalogue
- /skills/ — technologies and areas of interest
- /contact/ — public contact links
- /sitemap.xml — generated sitemap
- /404 — not-found page

## Project catalogue

Project metadata is defined in src/data/projects.ts and rendered by ProjectCard. Keep image files in public/images/projects/ and reference them with root-relative paths such as /images/projects/example.webp. Do not store production site images at the repository root or link to the repository's raw.githubusercontent.com URLs.

## Development

    npm install
    npm run dev

Type and component validation plus production build:

    npm run build

Preview the generated dist/ output:

    npm run preview

The build is static. Astro writes deployable files to dist/; node_modules/, .astro/, dist/, and Wrangler state are ignored by Git.

## Deployment

astro.config.mjs defines the canonical public URL. The production host should publish the contents of dist/ after a successful npm run build. The repository does not currently contain a deployment workflow or host-specific deployment configuration; hosting is managed outside this source tree.
