import { copyFileSync, existsSync, readdirSync, readFileSync } from "node:fs";
import { join, sep } from "node:path";
import assert from "node:assert/strict";

// Next 16.5 can export nested segment files while requesting flat names on navigation.
// Preserve the originals and supply aliases only when the flat assets are absent.
const files = readdirSync("out", { recursive: true });
for (const file of files) {
  const parts = file.split(sep);
  const index = parts.findIndex((part) => part.startsWith("__next."));
  if (index < 0 || parts.at(-1) !== "__PAGE__.txt") continue;
  const alias = join(
    "out",
    ...parts.slice(0, index),
    parts.slice(index).join("."),
  );
  if (!existsSync(alias)) copyFileSync(join("out", file), alias);
}

const xml = readFileSync("out/sitemap.xml", "utf8");
const urls = Array.from(
  xml.matchAll(/<loc>(.*?)<\/loc>/g),
  (match) => new URL(match[1]),
);
assert(urls.length > 0, "Empty sitemap");
const titles = new Set();
const descriptions = new Set();
const robots = readFileSync("out/robots.txt", "utf8");
assert(
  robots.includes("Sitemap: " + urls[0].origin + "/sitemap.xml"),
  "Sitemap and robots disagree",
);
assert(
  new Set(urls.map((url) => url.href)).size === urls.length,
  "Duplicate URLs",
);
for (const [, image] of xml.matchAll(/<image:loc>(.*?)<\/image:loc>/g)) {
  assert(existsSync(join("out", new URL(image).pathname)), image);
}
for (const url of urls) {
  const file =
    url.pathname === "/" ? "index.html" : url.pathname.slice(1) + ".html";
  const html = readFileSync(join("out", file), "utf8");
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert(title && !titles.has(title), "Missing or duplicate title: " + file);
  titles.add(title);
  const desc = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert(
    desc && !descriptions.has(desc),
    "Duplicate or missing description: " + file,
  );
  descriptions.add(desc);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, file);
  assert(!html.includes("skgpharma.co.in"), "Old domain on " + file);
  const preview = html.match(
    /<meta property="og:image" content="([^"]+)"/,
  )?.[1];
  assert(preview && existsSync(join("out", new URL(preview).pathname)), file);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert(
    canonical && new URL(canonical).href === url.href,
    "Canonical mismatch: " + file,
  );
  assert(
    html.includes('name="description"') && html.includes('property="og:image"'),
    file,
  );
  const blocks = Array.from(
    html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g),
    (match) => JSON.parse(match[1]),
  );
  const nodes = blocks.flatMap((block) => block["@graph"] || [block]);
  assert(
    nodes.some((node) => node["@id"] === url.href + "#webpage"),
    "Missing page entity: " + file,
  );
  if (url.pathname.startsWith("/products/")) {
    const product = blocks
      .flatMap((block) => block["@graph"] || [])
      .find((item) => item["@type"] === "Product");
    assert(
      product && existsSync(join("out", new URL(product.image).pathname)),
      file,
    );
  }
}
console.log(
  "Checked metadata and structured data on " + urls.length + " exported pages.",
);
