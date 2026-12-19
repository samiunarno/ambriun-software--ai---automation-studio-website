# Backbenchers Lab design review

The supplied folder had no Git history. The saved original is commit `c7ed375` on `main`. The review branch is `design/studio-motion`. The comparison uses production builds of the original snapshot and the redesign, served on localhost. Baseline capture was reconstructed from that snapshot after initial design work had started.

Open [the local comparisons](review/index.html) to choose a route and viewport. The local review folder is excluded from Git to keep 174 full-page JPEGs and browser reports out of the source history. It includes the [URL manifest](review/urls.txt), rendered text inventories, and the [navigation trace](review/route-test.json).

## 1 · Inventory and baseline

- Next.js App Router has 21 canonical URLs and eight existing aliases. The original brand mark uses an orange gradient from `#FD7705` to `#E64601`. Original surfaces included white and cream with `#0F172A` and `#475569` text and `#FC5200` accents. The logo source remains unchanged. The interface uses the requested blue on navy.
- Home retains the hero and dashboard, clients, seven services, AI, industry selector, ERP and HRM, reasons to work together, six process steps, case studies, technology, testimonials, engagement models, insights, FAQ and contact invitation.
- Services includes the catalogue and seven detail pages for ERP, websites, custom web apps, mobile apps, AI agents, HRM and chatbots. Each has the original product preview, capabilities, audience, stack, pricing and inclusions, process, FAQ and invitation as applicable.
- Work includes the featured project, project grid and three case studies for Seitanwatch, Fitout and Zyverra Textile. The detail layouts retain the overview, challenges, solution, features, delivery process, related work and contact invitation.
- About includes the mission, company background, milestones, values, people and invitation. Insights includes a featured article, article list, newsletter and five detail pages with contents, article body, sharing, related reading and invitation. Contact includes the contact methods, project enquiry, guidance and confirmation.
- Original shared components were BrandMark, ClientAppShell, Navbar, Preloader, RouteProgressAndCursor, AnimatedCounter, InteractiveWidgets, TechLogoSvg, CtaBanner, FaqAccordion, Footer and InsightCopyButton. Page components were HomeClient, WorkClient, ServiceDetailClient, InsightsClient and ContactClient.
- The screenshot pairs cover 1440 × 900, 820 × 1180 and 390 × 844 viewports with reduced motion and fully decoded images. The capture set includes each of the 29 existing URLs. The new 404 was checked separately.

## 2 · Foundations

Changed `app/layout.tsx`, `app/globals.css`, `src/sections/base.css`, `src/motion/{config,home,preferences}.ts`, package files, Next config, TypeScript paths and lint config. Self-hosted Space Grotesk, Inter and JetBrains Mono use Noto Sans Bengali for Bangla and taka. Chrome loaded the Bengali font and test headings with conjuncts and ৳ stayed within the viewport. Strict TypeScript and the production build passed.

## 3 · Navigation and controls

Changed `src/components/{ClientAppShell,Navbar,Footer,Preloader,ThemeToggle,RouteProgressAndCursor}.tsx`, their styles and `src/motion/{gsapSetup,hooks,scroll}.ts`. Navigation has seven service links, Escape dismissal, route focus, progress, motion and theme controls. The loader tracks actual outstanding assets with a 720 ms ceiling. Chrome tests passed for the menu, theme switch, pause and restart, mobile menu, touch scroll and heading focus after navigation.

## 4 · Graphics

Added `src/three/`, the GLSL declarations in `src/types/` and particle posters in `public/images/`. The server sends the headline and poster immediately. After pointer, keyboard or scroll activity, capable devices can load the interactive scene. The renderer supports 115,000, 82,000, 46,000 or 23,000 particles, with postprocessing limited to the top tier. The poster remains available if the GPU is weak or absent. The phone downloads only the visible upper part of the sphere. The Chrome test exercised the high tier. Disabling WebGL at six widths left readable content. Switching to reduced motion removed the canvases and scroll triggers.

## 5 · Home

Changed `src/sections/`, `src/components/{HomeClient,InteractiveWidgets,AnimatedCounter,TechLogoSvg,FaqAccordion,CtaBanner,WorkGrid}.tsx`, `src/layouts/` and typed presentation strings under `src/content/`. Original data modules remain in `content/`. The desktop timeline moved through the process and returned to its starting position in reverse. Tests covered the industry tabs, ERP filter, testimonial keyboard navigation and accordion. Illustrative displays carry sample-data labels.

## 6 · Other routes

Changed the page layouts in `app/`, added contact loading, error and missing-page states and updated the client components, AboutStory, SectionRail, StudioImage and styles under `src/`. Added optimized WebP variants alongside the original imagery. The original `lib/validation.ts` and form behavior are unchanged. All seven validation tests passed, as did local contact and newsletter flows. The supplied handlers simulate success locally. They do not deliver leads or persist subscriptions to a server.

Compared page titles, descriptions, Open Graph and Twitter fields, headings, image descriptions, control types, placeholders, required flags and link targets. No existing links, titles, main headings, metadata fields or image descriptions were missing or changed in the 29 captures. The new skip and scroll anchors are `#main` and `#clients`. The existing stack label is now a semantic heading. Normalized matching of the original visible lines found no missing main content. This check ignores case, whitespace, symbols and punctuation. New controls, sample labels and repeated marquee content mean the rendered text is not byte-identical.

## 7 · Verification

The production build passed with strict TypeScript and lint checks. The font subsets and licenses live under `src/assets/fonts`. The Bengali demo subset only covers the fixed messages, numbers and currency. Arbitrary Bengali text retains the full fallback. Phone layouts defer scroll effects until sections approach the viewport. Marquee repetitions are generated only for animated tracks and removed on cleanup.

Lighthouse 12.8.2 ran against the production home page on localhost. The comparison viewer links the desktop report and the median of three mobile runs. These are lab measurements. Production field vitals and sustained frame rates on physical phones remain unverified.

| Run | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Transfer |
|---|---|---|---|---|---|---|---|---|
| Before desktop | 44 | 97 | 96 | 100 | 2.2 s | 0 | 2,940 ms | 3,495 KiB |
| After desktop | 96 | 100 | 100 | 100 | 1.1 s | 0.015 | 120 ms | 689 KiB |
| Before mobile | 45 | 97 | 96 | 100 | 6.4 s | 0 | 6,070 ms | 3,458 KiB |
| Mobile 1 | 53 | 100 | 100 | 100 | 4.2 s | 0 | 4,060 ms | 515 KiB |
| Mobile 2 | 84 | 100 | 100 | 100 | 4.1 s | 0 | 200 ms | 515 KiB |
| Mobile 3 (median) | 78 | 100 | 100 | 100 | 4.1 s | 0 | 350 ms | 515 KiB |

Desktop met its performance target. Mobile performance and simulated LCP missed the 85 and 2.5 s targets despite reducing initial transfer to 515 KiB. The three mobile runs showed substantial variability in blocking time.

Chrome checks covered the route inventory, keyboard and touch interaction, reduced motion and no WebGL. Axe reported no violations across nine representative pages. Firefox 142 and WebKit 26 each passed 21 route and viewport checks, including the missing-page response. Safari, Edge and physical iPhone and Android devices were not tested. Automated checks cannot establish full WCAG compliance.

An instrumented build was used to diagnose and correct carousel velocity tracker retention. In 24 Home and Work navigations, no ScrollTrigger referenced a detached element. After warm-up, Home held 56 triggers and 672 listeners and Work held nine triggers and 576 listeners. The collected Home heap rose from 13.21 MB at change two to 16.13 MB at change 20 and 16.23 MB at change 24. This short run cannot establish zero continued growth. The temporary instrumentation was removed from the production code.

The final Chrome sweep loaded all 29 URLs and scrolled to the footer and back with no browser errors. All 174 captures were checked, including 2,407 matched normalized lines. Desktop web-vitals measured INP at 72 ms in the isolated interaction test and 672 ms under concurrent browser workloads. The latter missed the responsiveness target. The test logs are in the review folder. The Three.js integration logged a Clock deprecation warning.
