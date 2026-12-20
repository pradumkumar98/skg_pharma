# SKG Pharma on Cloudflare Workers

The Worker in src/worker.ts serves the static export from out and handles POST /api/contact. Uploading only out does not install the email handler.

Use Node 24 and npm ci. Run npm run lint and npm run build. Postbuild checks exported metadata and prepares navigation assets. Run npm start for a local Cloudflare preview. The legacy npm run pages:preview alias also builds first. Use npm run dev for Next.js development.

The canonical origin is https://skgpharma.in. Leave SITE_URL unset or set it to that HTTPS origin in the build environment. Remove any older domain override before rebuilding.

For email, configure RESEND_API_KEY as a Worker secret and CONTACT_FROM_EMAIL as a verified sender. CONTACT_TO_EMAIL defaults to the company address. Use an untracked .dev.vars for a Worker preview or .env.local for Next.js. Do not commit credentials.

The existing npm run pages:deploy script builds and runs wrangler deploy. Confirm the production target before publishing. After deployment, check /robots.txt, /sitemap.xml, /hi/pack-guide and a product detail URL. Submit the sitemap for the verified skgpharma.in property in Google Search Console and Bing Webmaster Tools.

[Cloudflare Workers static assets](https://developers.cloudflare.com/workers/static-assets/) · [Search and AI features](https://developers.google.com/search/docs/appearance/ai-features/)
