# SKG Pharma on Cloudflare Pages

This project uses Next.js static export for the website and a Pages Function for POST /api/contact. Run commands from the repository root with Node 24.

## Git deployment

1. Connect the repository in Cloudflare Pages. Use the repository root, build command `npm run build`, and output directory `out`. The npm postbuild step checks the generated HTML and adds navigation assets for Next.js 16.5.
2. Set the build variable `SITE_URL` to the public HTTPS origin if it differs from `https://www.skgpharma.co.in`. The domain in the current company data is the default. Rebuild after changes.
3. For email delivery, configure `RESEND_API_KEY` as an encrypted runtime secret and `CONTACT_FROM_EMAIL` as an address on a domain verified with Resend. Optional `CONTACT_TO_EMAIL` defaults to the company email. Use separate preview and production settings. Avoid placing secrets in public files or client variables.
4. Attach the canonical domain in Pages. The default headers exclude pages.dev hosts from indexing to avoid duplicate copies. Remove those noindex rules if a pages.dev URL will be the primary public domain.
5. Check the public sitemap at `/sitemap.xml` and submit it to Google Search Console and Bing Webmaster Tools once the domain is verified. Check the contact form with a real test enquiry before announcing the site.

## Local preview and CLI deployment

- `npm ci` installs dependencies from the lock file.
- `npm run dev` starts Next.js development. Use a private .env.local for local email settings.
- `npm run pages:preview` builds and runs Wrangler Pages locally. For an existing build use `npm start`. Use an untracked .dev.vars file for local Pages secrets.
- `npm run pages:deploy` builds and publishes with an authenticated Wrangler CLI. The default project name is skgpharma in wrangler.jsonc. Confirm the target account and project before publishing.

Keep the root functions directory with the source. Dashboard drag and drop of out alone does not compile the contact function. Use Git integration or Wrangler for the full site.

## Search visibility

Metadata is defined in src/lib/seo.ts. Product URLs and the sitemap follow src/data/products.ts. Homepage answers and FAQ markup share one source in src/components/Questions.tsx. Keep labels, contact details and company information current. Product pages link to ingredient references where available. Accurate markup helps crawlers interpret the content but does not guarantee rankings, citations or rich results.

[Cloudflare Pages static Next.js guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/) · [Pages Functions](https://developers.cloudflare.com/pages/functions/) · [Google AI features and websites](https://developers.google.com/search/docs/appearance/ai-features/)
