# Badi — Jacob Yaakoub

**Built to solve problems.**

Badi is the personal portfolio of Jacob Yaakoub, an independent software developer. It presents practical software, web development, automation, and technical services for people and businesses.

## Stack

- Astro with static output
- TypeScript with strict checking
- Tailwind CSS 4 through the Vite plugin
- Small, dependency-free browser scripts for navigation and theme preference

## Run locally

Requirements: Node.js `>=22.23.4` and npm.

```sh
npm install
npx astro dev --background
```

Astro prints the local address (usually `http://localhost:4321`). Manage the background server with:

```sh
npx astro dev status
npx astro dev logs
npx astro dev stop
```

## Build and check

```sh
npm run build
npx astro check
```

The static site is written to `dist/`. To preview the production build locally, run `npm run preview`.

## Configure the site

Set `SITE_URL` in the production build environment to the final public origin. This enables the canonical URL and generates `sitemap.xml`; `robots.txt` includes its sitemap address. Without `SITE_URL`, no domain is assumed and the sitemap is omitted.

For example, in a deployment environment configure `SITE_URL` as `https://your-domain.example` and run `npm run build`.

Contact details, social links, site identity, and the availability indicator are maintained in `src/data/site.ts`. Services and the substantiated skills list live in `src/data/services.ts` and `src/data/skills.ts`.

## Project structure

```text
src/
  components/   Navigation, theme toggle, and footer
  data/         Site identity, services, and skills
  layouts/      Shared page shell and SEO metadata
  pages/        Portfolio page, robots.txt, and sitemap route
  styles/       Design tokens, global styles, and theme colors
public/         Static assets and favicon
```
