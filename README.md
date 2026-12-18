# Backbenchers Lab — 3D Corporate Software Engineering Platform

A production Next.js 15 + TypeScript + Tailwind CSS + Three.js + GSAP + Lenis + Framer Motion application built for **Backbenchers Lab** (`backbencherslab.com`), featuring a persistent fixed WebGL scene, strict animation ownership, multi-route architecture, and interactive product demos.

## Quick Start

```bash
npm install
npm run dev       # Starts on http://localhost:3000
npm run build     # Production build check
npm run lint      # ESLint validation
```

### Run Logic Unit Tests

```bash
npx --yes tsx --test lib/validation.test.ts three/sceneStates.test.ts
```

## Project Architecture

- `app/` — Next.js App Router pages:
  - `/` (`app/page.tsx`) — Homepage showcase
  - `/services/[slug]` — Dedicated landing pages for all 7 services (`website-development`, `custom-web-applications`, `mobile-app-development`, `erp-software`, `hrm-software`, `ai-agents`, `ai-chatbots`)
  - `/work` & `/work/[slug]` — Case studies (`Seitanwatch`, `Fitout`, `Zyverra Textile`, `Dhaka Fiber Net Portal`, `HealthPoint Bilingual Triage`)
  - `/about` — Company story, journey milestones, leadership, and values
  - `/insights` & `/insights/[slug]` — Searchable articles and reading views
  - `/contact` — Zod-validated B2B lead qualification form & consultation scheduler
- `content/` — Single source of truth for all copy, verified statistics, team profiles, service catalogs, case studies, and insights (`site.ts`, `services.ts`, `work.ts`, `insights.ts`).
- `motion/` — Centralized motion tokens (`config.ts`), GSAP plugin registration (`gsapSetup.ts`), and reusable hooks (`hooks.ts`).
- `three/` — Persistent procedural Three.js WebGL canvas (`PersistentCanvas.tsx`), custom GLSL Fresnel & harmonic displacement shaders (`coreShaders.ts`), and route/section state targets (`sceneStates.ts`).
- `lib/validation.ts` — Pure Zod schemas and filtering utilities.

## Editing Content, Motion Tokens, and 3D Scene States

1. **Edit Company Copy / Pricing / Stats**: Update `content/site.ts`, `content/services.ts`, `content/work.ts`, or `content/insights.ts`.
2. **Adjust Motion Tokens**: Update easings, durations, stagger values, and tilt/magnetic limits in `motion/config.ts`.
3. **Customize 3D Scene States**: Edit camera coordinates, ring spread, isometric stack plate separation, and accent hex colors per route in `three/sceneStates.ts`.

## Deployment

Set any environment variables defined in `.env.example`, run `npm run build`, and start with `npm run start`.
