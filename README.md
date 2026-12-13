# GamerCr4cked

Personal portfolio for GamerCr4cked.

## Stack

- Astro — static site framework and component architecture
- TypeScript — typed project data and browser-side scripts
- Tailwind CSS v4 — design tokens and utility tooling
- Custom CSS — responsive visual system and component styling
- Cloudflare Pages — static hosting and deployment

The site is statically generated. It does not require a database, server runtime, or client-side UI framework.

## Development

Requirements: Node.js 22.12.0 or newer (Node.js 24 is selected in .nvmrc).

~~~bash
npm install
npm run dev
~~~

## Quality checks and build

~~~bash
npm run check
npm run build
npm run preview
~~~

The build runs Astro's type and component checks before generating the static site in dist/.

## Cloudflare Pages

Update the existing Pages project build settings:

- Framework preset: Astro
- Build command: npm run build
- Build output directory: dist
- Root directory: /
- Node.js version: 24 (or another supported version at or above 22.12)

The repository keeps the existing public routes:

- /
- /about/
- /projects/
- /skills/
- /contact/

A sitemap is generated at /sitemap.xml, and a custom not-found page is generated at /404.html.

## Project structure

- src/pages/ — route pages
- src/components/ — shared layout and project components
- src/data/projects.ts — typed project showcase data
- src/styles/global.css — Tailwind entry point and site design system
- src/scripts/ — small browser-side interactions
- public/ — static assets copied into the build output

## Updating projects

Edit src/data/projects.ts. Keep each project's status accurate:

- Complete — feature work is complete; maintenance may continue.
- Building — actively in development.
- Rework — an existing project is being revised.
- Experiment — exploratory work, not a finished product.

Do not mark a project complete simply because it has a public repository.
