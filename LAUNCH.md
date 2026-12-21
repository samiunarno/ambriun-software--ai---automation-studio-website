# Ambriun launch notes

## What is ready

The site is a Next.js application, with a homepage, seven service details, a service catalogue, three case studies, the portfolio, About, five articles, Insights and Contact. The original short URLs are supported. The monogram in `src/assets/brand/ambriun.png` is the supplied artwork. The site serves a small WebP version, with separate favicon and Apple touch icon sizes. The still artwork for browsers without WebGL comes from the same shader as the interactive sphere.

## Before accepting enquiries

- **Contact and newsletter delivery are not connected.** The existing handlers validate locally and display a confirmation in the browser. No submission reaches a mailbox, database or mailing list. This behavior was retained at the owner's request. Treat a displayed reference as a local confirmation only. A production delivery integration needs approval and an end-to-end test.
- The displayed email address is `info@backbencherslab.com`. The supplied Facebook, Instagram and LinkedIn URLs also use Backbenchers Lab. Confirm those accounts, the telephone number and the WhatsApp destination before public launch. No messages were sent during testing.
- Confirm that the supplied case-study images and existing client approvals are ready for public use. The graphics in the product demonstrations are samples. No new projects or client claims have been added.

## Deployment

Build from the repository or source archive with Node.js 22 and the npm lockfile. The site uses server rendering, including query-based contact preselection. Use a Next.js host or a Node.js service.

```sh
npm ci
npm run lint
npm run build
```

For a self-hosted standalone server, copy the generated static files and public assets into the standalone output after each build.

```sh
cp -R public .next/standalone/
cp -R .next/static .next/standalone/.next/
HOSTNAME=127.0.0.1 PORT=3000 node .next/standalone/server.js
```

These commands bind to the local interface for a reverse proxy on the same machine. For managed Next.js hosting use the platform's standard Next.js runtime. Keep existing environment values in the host's settings. Do not put credentials in the client bundle or source archive.

After deployment, check the production hostname with HTTPS, the logo and fonts, a case-study alias such as `/work/fitout`, a service quote link, newsletter and contact delivery, light theme, reduced motion and keyboard focus. Verify mobile scrolling on a real iPhone and Android phone. Keep the previous deployment available for rollback.
