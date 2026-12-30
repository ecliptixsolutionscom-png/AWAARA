// Run after npm run build: node tests/gallery.mjs
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import app from "../.output/server/index.mjs";

const photos = JSON.parse(
  await readFile(new URL("../src/data/gallery-photos.json", import.meta.url)),
);
assert.equal(photos.length, 75);
assert.equal(new Set(photos.map((photo) => photo.id)).size, photos.length);
assert.ok(!photos.some((photo) => ["0174", "0177"].includes(photo.id)));
assert.equal(photos.filter((photo) => photo.featured).length, 8);
for (const photo of photos) {
  assert.ok(photo.width > 0 && photo.height > 0 && photo.alt);
  for (const asset of [
    photo.src,
    photo.full,
    ...photo.srcSet.split(", ").map((entry) => entry.split(" ")[0]),
  ]) {
    assert.ok(asset.startsWith("/gallery/") && asset.endsWith(".webp"));
    assert.ok((await stat(new URL(`../.output/public${asset}`, import.meta.url))).size > 0);
  }
}
for (const path of ["/", "/gallery", "/gallery/ugly-sweater-christmas-party-2026"]) {
  const response = await app.fetch(
    new Request(`https://awaara.live${path}`),
    {},
    { waitUntil() {} },
  );
  assert.equal(response.status, 200, path);
  const html = await response.text();
  assert.ok(html.includes('href="/gallery"'), path);
  assert.ok(html.includes("+1 (825) 882-2993"), "Contact unchanged");
  assert.ok(
    !html.includes("picdrop.com/chhavipahujaphotography/MwqFxMEPXx/"),
    "No image hotlinking",
  );
  if (path === "/") {
    assert.equal((html.match(/data-gallery-photo="/g) ?? []).length, 8);
    assert.ok(html.indexOf('id="experiences"') < html.indexOf('id="gallery"'));
    assert.ok(html.indexOf('id="gallery"') < html.indexOf('id="about"'));
  } else {
    assert.ok(html.includes("ImageGallery"));
    assert.ok(html.includes('rel="canonical"'));
    assert.equal((html.match(/property="og:image"/g) ?? []).length, 1);
  }
  if (path.endsWith("2026")) {
    assert.equal((html.match(/data-gallery-photo="/g) ?? []).length, 24);
    assert.ok(html.includes('"numberOfItems":75'));
    assert.ok(html.includes("ImageObject"));
    assert.ok(html.includes("Chhavi Pahuja"));
  }
}
const missing = await app.fetch(
  new Request("https://awaara.live/gallery/not-published"),
  {},
  { waitUntil() {} },
);
assert.equal(missing.status, 404);
const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
assert.ok(sitemap.includes("https://awaara.live/gallery/ugly-sweater-christmas-party-2026"));
console.log(
  "PASS: 75 unique local photos, 8 homepage selections, all variants, SSR metadata/schema, 24-photo initial album, unknown album 404, navigation and sitemap.",
);

process.exit(0);
