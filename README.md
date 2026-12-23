# Ambriun studio

A self-hosted Next.js App Router site. The studio homepage leads to software services, interactive sample projects, the team’s approach, articles and project booking. The Inquiry Assistant and its interactive lead sheet live at `/product`. The visitor can try a local scripted assistant, estimate the value of after-hours inquiries and request a demo. Booking requests require a working server. The demo never sends conversation text to a model or analytics.

## Run and check

Use Node 22.21 or newer and npm. Build in a neutral checkout folder such as `ambriun`. Next embeds absolute paths in tracing and development caches. Keep the repository and its history private. Deploy from a clean checkout of the approved branch. Never serve the repository root, caches, historical snapshots or review captures.

```sh
npm ci
npm run dev
```

Copy `.env.example` to `.env.local` for local credentials. Keep secrets out of version control. To check a release, run the following in a neutral checkout.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start -- -H 127.0.0.1 -p 3292
```

From another terminal, run `python3 scripts/verify-release.py --port 3292` with Python 3.9+, Git, ripgrep and the local audit history. This checks names and paths against the original inventory, raw and decoded artifacts, all sitemap pages, the missing page and former case and article paths. Use it for this launch with all legacy articles withheld. Inspect new artwork and screenshots separately before a release. The three-letter check is a token search so unrelated dependency digests and longer words do not become false identity matches.

## Production settings

- `NEXT_PUBLIC_SITE_URL` needs the approved HTTPS custom origin at build time. Until supplied the reserved development origin is used and indexing is disabled. Rebuild after setting it. Use a host outside mainland China for now.
- Edit `src/config/site.ts` with the business email, phone, messaging URL, address and real company profile. Unconfirmed links stay hidden. Confirm the sender domain and mailboxes. Only add approved profiles to structured data.
- Set `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` and server-only `RESEND_API_KEY` for email. Set `LEAD_WEBHOOK_URL` to a private HTTPS endpoint that appends a row to the sales sheet. Configure the service to accept the JSON fields `name`, `email`, `company`, `website`, `product`, `whatsapp`, `message`, `consent`. Store strings as literal values using the sheet API's RAW mode. Deduplicate retries using the Idempotency-Key header. Respond with HTTP 200 and `{"ok":true}` after writing. Keep the URL private and restrict sheet access to authorized staff.
- `POST /api/contact` validates the form, rejects the hidden field and sends email before the sheet request. Success requires both acknowledgements. A sheet failure can leave a delivered email. Reconcile partial failures against the inbox. In staging test both steps, a duplicate retry, validation, missing credentials and provider errors before enabling intake. No newsletter is enabled.
- Use a trusted reverse proxy that **replaces** forwarded IP headers and prevents direct access to the origin. Set `CONTACT_IP_HEADER` to the header it supplies. The default is `x-forwarded-for`. The limiter is per process, five submissions per IP per minute. Missing addresses share one bucket. Use a shared gateway limit for multiple instances.
- Set `UMAMI_URL` to your self-hosted instance and `UMAMI_WEBSITE_ID` for the registered site. Browser events go to the same-origin `/api/events` route. This forwards the event name, page path, hostname and website ID only. Without settings it discards events. No analytics cookies, third-party scripts or tracking identifiers. Event counts are aggregate. The messaging event is reachable only after its URL is supplied.
- The browser uses local WOFF2 fonts, icons and artwork. Server integrations contact the email API, the configured spreadsheet webhook and optionally the self-hosted analytics endpoint. External profile and messaging links require deliberate navigation.

## Publishing controls

`content/` holds typed page text. Check the pricing notes on home, plan and individual service pages. Confirm the pilot cost, timeline and lead ownership with sales. Confirm the optional management and engineering description with operations. Complete all five security answers from verified infrastructure records. Obtain legal review of the privacy notice, consent, analytics, data transfers and terms before accepting personal data.

The historical locations and permission gaps for all 32 items are in [AUDIT.md](./AUDIT.md). The original evidence is preserved unaltered at private Git snapshot `7c39aa7`. Restrict access, maintain a separate private archive and keep written permissions there. Replace pending records in `content/proof.ts` only when the content, attribution and publication rights have been verified. The two old quotes cannot be repurposed. Every published case requires authorized client identification, a problem, solution, timeline, tools, supported results and clearance for any quote or screenshots.

The five existing articles from the public studio site are enabled in `content/insights.ts`. Keep future work hidden until individually reviewed and marked `CONTENT_CONFIRMED: true`. Confirm claims, editorial ownership, attribution and dates before deployment. English is the only published locale. Before enabling `zh-CN`, add localized routes and copy, get native review, link the language menu and enable the live locale in `src/config/site.ts` for alternate URLs.

## Launch checklist

Secure the domain and business mail, create official profiles, review trademark filing, update external listings and remove stale public downloads from the prior deployment and CDN. Verify real inbox delivery and sheet rows with authorized test data. Check the custom domain, canonicals, robots, sitemap, mobile experience and regional connectivity. Collect real-user performance measurements after launch.

Test the live site from mainland China before launch and after every major change.
