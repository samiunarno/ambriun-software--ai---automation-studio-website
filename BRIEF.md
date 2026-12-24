# Ambriun GSAP upgrade

Prepared for Ambriun, 24 December 2026

## Goal
Make ambriun.vercel.app feel premium and interactive with GSAP, so visitors understand the services and ask for a quote. Animation must explain the product, not just decorate it.

## Business
Ambriun is a software company in Dhaka. It builds websites, web and mobile apps, ERP, HRM, AI agents and Bangla/English chatbots. The audience is business owners, many of them on mobile phones.

## Design direction
The idea is one connected system: a sale happens, stock updates, accounts post, the dashboard changes. Keep the current logo, brand colors, fonts, text, prices and links. Motion should be smooth, precise and calm.

## Home page animations

| Section | Animation |
| --- | --- |
| Hero | Headline reveals line by line with SplitText. Service chips float in. Background reacts gently to the mouse. Text is readable at once. |
| Client logos | Smooth endless marquee that slows on hover. |
| Services | Cards reveal in groups. On desktop, a slight 3D tilt follows the cursor. |
| ERP flow (main highlight) | Pinned section: a line travels from POS to stock, accounts and dashboard as the user scrolls. |
| AI chatbot | Chat messages appear one by one with a typing indicator. |
| Industries | Smooth transition when the user switches tabs. |
| ERP and HRM previews | Numbers count up, table rows and charts draw in. |
| Process | A progress line fills through the six steps. |
| Case studies | Image reveal and draggable slider. |
| Final call to action | Large text reveal and a magnetic button. |

## Technical rules
- Use gsap and @gsap/react with the useGSAP hook. Use ScrollTrigger, SplitText and Draggable only where needed.
- Keep animation code in client components, so page content still renders on the server.
- Use gsap.matchMedia(). On mobile, remove pinning, tilt and cursor effects.
- Respect reduced motion, and keep the existing Pause motion button working.
- Animate mainly transform and opacity. Clean up all triggers when the page changes.
- Do not add Three.js or a smooth scroll library without asking first.
- Do not invent clients, numbers or reviews. Keep the “Sample data” labels.

## Done when
- The build and lint pass with no console errors.
- There is no sideways scrolling at 360 px width.
- Mobile Lighthouse performance is 85 or higher, and not badly lower than today.
- Text does not jump while loading, and all links work with a keyboard.
