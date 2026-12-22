# Ambriun release review

The product rebrand is on `rebrand-ambriun`. All 18 published pages have a unique title and canonical URL. Contact intake requires the production integrations listed below.

## Delivery

| Files | Change |
| --- | --- |
| `app/page.tsx`, `content/home.ts`, `src/components/{World,Header,Footer,HowItWorks}` and associated styles | Nine-part home experience, globe with inquiry and reply paths, clocks, progress line, FAQ, pause control, mobile navigation, language availability and booking bar. |
| `public/`, `app/icon.svg`, `app/favicon.ico`, `src/assets/fonts/`, `src/components/Brand.tsx` | Local brand assets, geographic illustration, Sora and Inter, app icons and 1200 × 630 sharing image. |
| `content/{demo,use-cases}.ts`, `src/components/{LiveDemo,UseCases}.tsx`, `src/lib/{demo,exportLead}.ts` | Three scripted presets, direct links from each use case, seven-field lead sheet, CSV download and local email-alert preview. |
| `app/pricing/`, `src/components/Calculator.tsx`, `content/pricing.ts`, `src/lib/calculator.ts` | Four plan descriptions, editable range and number inputs, monthly estimate and formula tests. |
| `app/{about,contact,work,services,security,privacy,terms,insights}/`, `content/`, `src/components/Inner*` | Product-first inner pages, eight service details, role-based About page, publication controls and legal drafts. |
| `src/components/{BookLink,ContactForm}.tsx`, `src/lib/{contact,limits,delivery,events}.ts`, `app/api/` | Shared validation, accessible form feedback, rate limiting, email and sheet delivery, optional self-hosted event collection. |
| `src/config/site.ts`, `src/lib/meta.ts`, `app/{layout,sitemap,robots,not-found,error}.tsx` or `.ts`, `content/meta.ts` | Origin configuration, icons, page metadata, organization and FAQ schemas, English alternates, draft handling and published sitemap. |
| `content/proof.ts`, `AUDIT.md`, `AGENTS.md`, `.env.example`, `README.md`, `scripts/verify-release.py` | Evidence register, archive references, brand rules, deployment guide and repeatable identity check. |
| `package*.json`, `next.config.ts`, `src/lib/*.test.ts` | Removed obsolete dependencies, local release configuration and 17 tests. |

## Checks

Lint, TypeScript, production build and all 17 tests passed. Local Chrome exercised 18 published pages and a 404 at 360, 768 and 1440 pixels. The checks recorded zero layout overflows, runtime errors, automated accessibility violations or external browser requests. Checks included keyboard tabs, dark mode, reduced motion, mobile navigation, all lead fields, a downloaded CSV, calculator updates, FAQs and form failure and simulated success. Screenshots are in the local `review/` directory.

Reproduce the identity check against a local production server on port 3293.

```sh
python3 scripts/verify-release.py --port 3293
```

The source scan covers version-controlled and new application files. The build scan covers the production output. The route scan covers sitemap pages, retired project redirects, hidden articles and the missing page. Old development caches, installed vendor packages, historical Git objects and private review archives are outside the release scan.

## Remaining approvals and settings

| Owner | Outstanding item |
| --- | --- |
| Sales | Confirm home pilot cost, rollout time and ownership terms, all prices, payment terms, monthly allowances and individually marked service prices. |
| Operations | Confirm the delivery-model line and response window. Set approved business email, phone, messaging link, address, company profile and custom HTTPS origin. |
| Engineering and operations | Set sender, recipient, email key, private lead-sheet webhook and trusted IP header. Test real mail and sheet rows. Configure self-hosted analytics if desired. |
| Security owner | Verify and complete all five answers covering storage, access, provider, retention and deletion. |
| Counsel | Review Privacy and Terms, the consent language, international data handling and trademark filing. |
| Evidence owner | Maintain the original private archive. Obtain written permission and dated evidence for each item before changing publication status. |
| Editorial and localization | Confirm each of the five article drafts individually. Obtain native review and implement Chinese content before publishing that locale. |
| Business owner | Register the domain and mail, update external listings and profiles, clear retired downloads from hosting and CDN, test from mainland China and collect field performance after launch. |

The 32 unverified records comprise Q01–Q02 (former attribution), L01–L06 (mark permission), C01–C03 (client consent, asset rights and outcomes), S01–S09 (dated count evidence), T01–T08 (affiliation and consent), and M01–M04 (company history). Each record points to the unchanged historical source. The item-by-item source locations are in AUDIT.md.

Server-side requests with credentials configured go to the email API, the lead-sheet webhook and optionally the self-hosted analytics instance. The demo runs in the browser. Real email delivery, production analytics, mainland connectivity and field INP require the live configuration.
