# Ambriun pre-rebrand audit

**Step 0 · 21 December 2026 · awaiting approval**

Source snapshot `7c39aa7` on `design/ambriun-violet`. Review branch `rebrand-ambriun`. All locations refer to that snapshot or its existing local outputs. Only the rules and this report have been added. No proof, routes, deployments or user files have been removed or changed.

**Hold launch.** The shared footer exposes the previous business's contact details on every tested page. A downloadable source brief includes a second phone number. The homepage attributes two quotations to the previous business. No permission records were found for the existing proof.

Use the snapshot and line numbers below to inspect originals privately. Wildcards mask identifying filenames and group duplicate artifacts. A dash means a binary, filename or whole-file finding. The audit intentionally omits names, contact values and verbatim quotations.

## Public exposure and identity

| File | Line | What it is | Proposed action after approval |
| --- | --- | --- | --- |
| `content/site.ts` | 2–6, 15–19 | Agency pitch, geography, hours, dates and response promises | Move verified company configuration to `src/config/site.ts`. Replace agency metadata and confirm operating promises. |
| `content/site.ts` | 7–14, 21–23 | Phone in three forms, messaging link, mailbox, mail link, two street address forms and three previous profiles | Use [PLACEHOLDER: operations to provide approved contact details and profile URLs]. Hide unresolved links. |
| `public/assets/aistudio/Paste_December_18__2026_-_4_35PM_14c82e2c` | See brief index below | Downloadable 897-line brief with old identities, contacts, claims and conflicting numbers | Preserve a restricted original, remove the public copy, rebuild and invalidate deployed copies. |
| `.aistudio/artifacts/brain/*/.system_generated/logs/media/step_1_media_0.txt` | Same brief index | Byte-identical tracked duplicate | Retire both copies after recording provenance. Exclude future tool artifacts. |
| `src/components/Footer.tsx` | 16–41, 64–69, 89–102 | Global contact links, profiles and local newsletter UI | Replace footer, omit unconfigured newsletter and unverified links. |
| `src/components/ContactClient.tsx` | 63, 98–149, 195, 249, 272, 299, 479–491 | Old contact channels, named sample, regional number format, local submission state | Use neutral examples, approved contact configuration and verified server delivery before showing success. |
| `src/components/CtaBanner.tsx` | 55 | Prior messaging destination | Use the booking CTA and suppress unverified contact paths. |
| `src/content/home.ts`, `src/content/pages.ts` | 3–42, 58 / 1–29 | Agency navigation, offers, social and trust copy | Replace with typed product content and one booking CTA. |
| `src/components/InteractiveWidgets.tsx`, `src/content/demos.ts` | 274, 416, 514, 572, 630, 674, 678, 785 / 35 | Customer name, sample names, businesses and domains in mockups | Retire agency examples. Use explicitly fictional presets and label illustrative figures “Sample data”. |
| `components/BrandMark.tsx` | 28, 34, 46–47 | Prior SVG identifiers and logo | Remove old implementation and references. |
| `src/components/BrandMark.tsx`, `src/assets/brand/ambriun.png`, `public/images/ambriun.webp`, `app/apple-icon.png`, `public/favicon.ico` | 3–11 / — | Interim artwork and app icons | Replace with supplied wordmark, icon and matching social artwork. |
| `src/motion/preferences.ts`, `lib/validation.ts`, `lib/validation.test.ts` | 6 / 106 / 75 | Former initials in local storage and lead identifiers | Change storage and ID prefixes and update assertions. Preserve motion preference functionality. |
| `lib/validation.test.ts` | 37–60, 78–103, 106–113 | Named fixtures, sample addresses, published slugs, legacy phone and proof counts | Use synthetic fixtures and test verification gates and redirects. |

**Brief index** for both copies above. Identity matches occur on lines 1–3, 7, 12, 31, 38, 41, 43, 109–111, 154, 185–186, 221, 268–269, 310, 340, 378, 396, 400, 416–417, 436, 441, 452, 463, 474, 488–489, 519, 542–544, 567, 649, 688–689, 713, 719–720, 727, 734, 742, 807, 817, 819, 890 and 892. Lines 542–544 contain the contact block. Line 719 contains both numbers.

## Proof register

Every ID below is **unverified**. IDs within a range map in order to the source lines. This is a proposed disposition. Live rendering has not changed.

| File | Line | What it is | Proposed action and missing evidence |
| --- | --- | --- | --- |
| `content/site.ts` | 34–37 | S01–S04 · project, client, industry and experience counts | Withhold pending dated source records, definitions and applicability to Ambriun. |
| `content/site.ts` | 41–44 | S05–S08 · project, client, experience and team counts | Withhold pending delivery records and roster verification. Retain separate source references for repeated claims. |
| `src/content/home.ts` | 42 | S09 · additional trust count | Remove trust strip. No evidence of the claimed relationships. |
| `content/site.ts` | 48–53 | L01–L06 · six customer marks | Require written permission for each name and mark. |
| `content/site.ts` | 241–249, 250–257 | Q01 and Q02 · attributed testimonials | Both identify the former company in the quotation itself. Preserve each original privately. Never rename, edit or republish it as Ambriun proof. |
| `content/site.ts` | 309–316 | T01–T08 · eight named profiles, titles and initials | Verify current affiliations and obtain individual consent. Use role-only cards meanwhile. |
| `content/site.ts` | 319–340 | M01–M04 · founding, leadership, product and headcount milestones | Withhold pending dated records and confirmation that the history belongs to this entity. |
| `content/work.ts` | 44–134, including 45–49, 54–59, 65, 70, 131 | C01 · project, slug, alias, image, alternative text and delivery claims | Require written permission, asset rights and support for outcomes. |
| `content/work.ts` | 135–190, including 136–151, 153, 158, 169, 185, 188 | C02 · project, slug, alias, image, storefront domain and delivery claims | Withhold including domain and screenshots pending equivalent evidence. |
| `content/work.ts` | 191–243, including 192–196, 200–205, 209, 221, 238, 241 | C03 · project, slug, alias, image, alternative text and delivery claims | Withhold pending equivalent evidence. |

**Proposed reconciliation of the identity and preservation rules.** Put a typed record for each ID in `content/proof.ts` with `verified: false`, a permission note and a source reference. Keep verbatim originals and permissions in [PLACEHOLDER: private evidence archive designated by the owner]. Do not copy protected identities into the new source tree, client bundles or generated HTML. Verify archival access before removing originals. Render only explicitly verified, publication-safe records. Show “First pilot results will be published here” until then. Historical Git objects remain unchanged.

## Pages and publishing paths

| File | Line | What it is | Proposed action |
| --- | --- | --- | --- |
| `app/layout.tsx`, `app/about/page.tsx`, `app/contact/page.tsx` | 30–46 / 18–20, 39, 48–54, 88 / 4–7 | Global and page metadata, geography, team, history and old service promise | Rewrite metadata, mission, role cards and contact expectations. Use [PLACEHOLDER: owner to confirm custom site URL]. |
| `app/work/page.tsx`, `app/work/[slug]/page.tsx` | 4–8 / 19–33, 44–48 | Index, static paths, metadata and links for all three projects plus aliases | Gate index and remove generated details. Redirect all old detail requests to /work with noindex and exclude them from sitemap. |
| `src/components/WorkClient.tsx`, `WorkGrid.tsx`, `ProjectDeck.tsx` | 17, 32 / 53 / 14, 22, 50, 67 | Counts, project links, images and alt text | Supply only approved records to all consumers. |
| `src/sections/Hero.tsx`, `Expertise.tsx`, `Stories.tsx`, `src/components/MemberDirectory.tsx` | 89–92 / 34, 78–84 / 19, 80, 132–160 / 25–31, 50, 74 | Home and team proof surfaces, cards and counters | Remove unsupported claims, named profiles and rotating proof. |
| `content/insights.ts` | 31–38, 84–91, 124–131, 160–167, 195–202 | A01–A05 · five articles, aliases and corporate bylines. No individual bylines found. | Require per-article `CONTENT_CONFIRMED=true` and authorship review. |
| `app/insights/page.tsx`, `app/insights/[slug]/page.tsx`, `src/components/InsightsClient.tsx` | 4–8 / 19–33, 44 / 20–21, 219–240 | Article index, metadata, aliases, local newsletter success | Hide and noindex unconfirmed content, including aliases. Remove signup until configured. |
| `app/services/page.tsx`, `app/services/[slug]/page.tsx`, `content/services.ts` | 11–13 / 18–22 / 83–142, 250–387, 428–467, 573–641, 754–822, 931–999, 1107–1176, 1285–1335 | Seven detail pages, regional framing and old pricing | Preserve service paths, review metadata and mark prices [PLACEHOLDER: confirm price]. |
| `content/site.ts`, `src/components/TechLogoSvg.tsx`, `public/tech/*.svg` | 219–239, 260–306 / 18–56 / — | Technology list, 23 vendor icons and agency plans | Remove logo rail and obsolete plans. Preserve required notices for retained assets. |

## Assets, tooling and generated copies

| File | Line | What it is | Proposed action |
| --- | --- | --- | --- |
| `public/images/case-*.{jpg,webp}`, `public/images/case_*.jpg`, `src/assets/images/case_*.jpg` | — | Twelve named files. Embedded storefront branding also includes names beyond the case titles. | Quarantine all variants with their source records. Require screenshot clearance. |
| `public/images/about-team.*`, `{public,src/assets}/images/about_team_*.jpg`, `{public,src/assets}/images/insight*` | — | Unverified team and article art | Withhold from public assets until reviewed. |
| `.aistudio/artifacts/brain/*/.tempmediaStorage/*.png` | — | 25 captures, seven filenames with old initials. Screenshots contain old marks and quotations. The desktop contact capture includes contact values. | Archive privately and remove tracked captures from distribution. |
| `package.json`, `package-lock.json`, `metadata.json` | 2 / 2, 8 / 2–5 | Project name, description and obsolete capability metadata | Rename package, sync lockfile and replace or retire metadata. |
| `bun.lock`, `package-lock.json` | 1472 / 10162 | Incidental three-letter substring in integrity digests | False positives. Never hand-edit integrity hashes. Report separately in final scan. |
| `README.md`, `DESIGN-REVIEW.md`, `LAUNCH.md` | 3 / 1, 12 / 10, 33 | Previous identity, project references, contact and launch examples | Update operator documentation and add mainland China testing guidance. |
| `.env.example`, `next.config.ts` | 1–5 / 6, 10–12 | Obsolete environment template, third-party image allowlist and local path tracing | Provide safe example settings, remove remote image allowance and build in a neutral checkout path. |
| `.next/server/app/**/*.html`, `*.rsc`, server chunks and `.next/static/chunks/*` | Whole files, often 1 | Generated HTML, serialized data and scripts repeat contacts, slugs and proof | Rebuild from approved sources and inspect static and dynamic responses. |
| `.next/{cache,types,trace}`, `.next/{prerender-manifest,required-server-files}.json`, `.next-dev/**` | — | Prior route data and absolute paths containing the old checkout name | Discard stale build artifacts after review and regenerate in a neutral directory. |
| `.next/standalone/{.next,public,package.json,server.js}` | — | Deployable duplicate of routes, metadata, downloadable brief and images | Replace complete deployment bundle. Check public assets separately from route HTML. |
| `review/**`, including `comparison.zip` and two `previews.zip` archives | — | Ignored historical captures, reports, logs and exported previews | Keep private and outside deployment. Regenerate review artifacts separately. |
| `node_modules/**`, `.next/standalone/node_modules/**` | — | Registry strings, generated metadata and incidental binary matches | Reinstall from clean lockfile and inspect shipped dependencies separately. Preserve licenses. |

## Verification at the checkpoint

- Searched tracked and ignored paths, hidden files, source text, SVG, configuration, comments, compiled files and raw bytes, excluding the Git database. Checked mixed case, initials, separators, URL decoding, HTML entities and escaped characters against the original identity, both phone numbers, contact variants, names, aliases and domains. Reviewed archive member names and text. A local OCR pass covered 56 images. OCR cannot establish rights or guarantee detection of stylized marks.
- The broad byte and filename scan flagged 40 of 200 tracked files, 180 production output files, 132 additional standalone files, 37 development output files, 40 local review files and 20 dependency files across both installations. Counts include incidental matches, duplicate output and integrity strings. This is the pre-change baseline. Zero-hit verification is pending implementation.
- Tested the existing production server locally. All 29 published paths returned HTTP 200. They comprise six main pages, seven service details, six project paths and ten article paths including aliases. A missing route returned 404. All 30 responses included old phone, email and profile links. Eight exposed client references in image alternative text. The homepage contained the old brand inside quotations.
- Only the missing page was marked noindex. No canonical links or JSON-LD appeared in the 30 responses. No authored sitemap, robots file, redirect rules, CMS seed source, contact handler or separate `out/` export was found.
- The application uses local fonts. No active third-party analytics or embedded remote script was identified in application source. The image host allowance is configuration only. Messaging and profile destinations are user-initiated links. No external requests were made to verify ownership or submit data.

**Approval checkpoint.** Review the proposed handling of originals, old contact details, article visibility and case redirects before implementation. The current application still exposes the findings above.
