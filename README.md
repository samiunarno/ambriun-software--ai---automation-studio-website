# Ambriun

Next.js 15 App Router, React 19, TypeScript and Tailwind CSS. The portfolio uses the three supplied case studies for Seitanwatch, Fitout and Zyverra Textile.

## Run locally

```bash
npm ci
npm run dev
```

Open [the homepage](http://localhost:3000) or [the project gallery](http://localhost:3000/work). Development uses `.next-dev` so it can coexist with a production preview.

```bash
npm run lint
npx tsx --test lib/validation.test.ts
npm run build
npm start
```

Development and production both default to port 3000. Stop the development process first or use `npx next start -p 3143` for a separate local preview.

## Site map

- The homepage links to seven service pages under `/services`, the portfolio, articles and contact form.
- `/work` has a swipeable project deck and a category filter. Each `/work/[slug]` page supports section navigation, an image viewer with zoom and adjacent projects. Original short URLs still resolve.
- `/about` includes the company story, values and an interactive directory.
- `/insights` supports search and filtering. Each article under `/insights/[slug]` includes section navigation.
- `/contact` accepts the existing service query parameter. The supplied contact and newsletter handlers validate locally. The confirmation does not indicate delivery to a server.

## Source guide

- `app/` defines routes, metadata and global styles. `content/` holds company information, articles, services and case studies. `src/content/` holds interface labels and presentation copy.
- `src/components/`, `src/sections/` and `src/layouts/` contain shared controls, sections and their styles. The main portfolio components are `ProjectDeck`, `WorkGrid`, `ProjectImage` and `SectionRail`.
- `src/motion/config.ts` contains timing and interaction settings. GSAP controls scroll effects and gallery filtering. Motion controls discrete UI transitions. Lenis shares the GSAP clock.
- `src/three/` contains the on-demand particle renderer, quality selection, GLSL and static fallbacks. Test both reduced motion and normal motion when changing the scene.
- `lib/validation.ts` contains validation and filtering logic. See [the design review](DESIGN-REVIEW.md) for test coverage and limitations.
