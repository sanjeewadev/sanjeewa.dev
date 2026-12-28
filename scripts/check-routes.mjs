import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { setTimeout as delay } from "node:timers/promises";
import nextConfig from "../next.config.mjs";
import { projects } from "../src/data/projects.js";

// Reserve an available port so this check does not interfere with a dev server.
const reservation = createServer();
reservation.listen(0, "127.0.0.1");
await once(reservation, "listening");
const port = reservation.address().port;
await new Promise(resolve => reservation.close(resolve));

const origin = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, [
  "node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port),
], { stdio: ["ignore", "inherit", "inherit"] });
const exited = once(server, "exit");

async function request(path) {
  return fetch(origin + path, { redirect: "manual", signal: AbortSignal.timeout(5000) });
}

try {
  let home;
  for (let attempt = 0; attempt < 40; attempt++) {
    if (server.exitCode !== null) throw new Error("Production server exited");
    try {
      home = await request("/");
      break;
    } catch {
      await delay(250);
    }
  }
  assert.equal(home?.status, 200);
  const html = await home.text();
  assert.ok(html.includes('rel="canonical" href="https://sanjeewa.dev"'));
  assert.ok(html.includes('content="https://sanjeewa.dev/og-image.jpg"'));
  assert.ok(html.includes('content="summary_large_image"'));
  assert.ok(!html.includes("fonts.googleapis.com"));
  assert.equal(home.headers.get("x-content-type-options"), "nosniff");
  assert.equal(home.headers.get("x-frame-options"), "DENY");
  assert.equal(home.headers.get("referrer-policy"), "strict-origin-when-cross-origin");
  assert.equal(home.headers.get("x-powered-by"), null);
  console.log("PASS canonical, social metadata, local fonts and response headers");
  for (const anchor of ["about", "work", "knowledge", "journey", "studio", "contact", ...projects.map(project => project.id)]) {
    assert.ok(html.includes(`id="${anchor}"`), anchor);
  }
  assert.ok(!html.includes('href="/contact"'));
  assert.ok(!html.includes("<form"));
  assert.ok(html.includes('href="mailto:sanjeewa3049@gmail.com"'));
  console.log("PASS homepage anchors and direct contact");

  for (const { source, destination } of await nextConfig.redirects()) {
    const response = await request(source);
    assert.equal(response.status, 308, source);
    const target = new URL(response.headers.get("location"), origin);
    assert.equal(target.href, new URL(destination, origin).href, source);
    assert.equal((await request(target.pathname + target.search)).status, 200);
    console.log(`PASS ${source} → ${destination}`);
  }

  // Old tracking and enquiry parameters remain local and are not read by the homepage.
  const query = "?service=development&industry=beauty&next=https%3A%2F%2Fexample.com";
  const response = await request("/contact" + query);
  assert.equal(response.status, 308);
  const target = new URL(response.headers.get("location"), origin);
  assert.equal(target.origin, origin);
  assert.equal(target.pathname, "/");
  assert.equal(target.hash, "#contact");
  assert.equal(target.searchParams.get("service"), "development");
  assert.equal(target.searchParams.get("next"), "https://example.com");
  assert.equal((await request(target.pathname + target.search)).status, 200);
  console.log("PASS legacy query stays local, no redirect loop");

  const sitemap = await request("/sitemap.xml");
  assert.equal(sitemap.status, 200);
  assert.deepEqual([...((await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g))].map(match => match[1]), ["https://sanjeewa.dev/"]);
  const robots = await request("/robots.txt");
  assert.equal(robots.status, 200);
  assert.ok((await robots.text()).includes("https://sanjeewa.dev/sitemap.xml"));
  for (const path of ["/favicon.svg", "/site.webmanifest", "/og-image.jpg", "/assets/me/sanjeewa-vipula-kumara-freelance-web-developer.webp", ...projects.flatMap(project => [project.cover, ...(project.screenshots ?? [])].filter(Boolean).map(image => image.src))]) {
    const asset = await request(path);
    assert.equal(asset.status, 200, path);
    assert.ok((await asset.arrayBuffer()).byteLength > 0, path);
  }
  console.log("PASS sitemap, robots, manifest, favicon and project assets");

  for (const path of ["/nonexistent-page", "/industries/unknown", "/og-image.png"]) {
    const missing = await request(path);
    assert.equal(missing.status, 404, path);
    assert.ok((await missing.text()).includes("Page not found"));
  }
  console.log("PASS unknown pages and retired asset return 404");
} finally {
  server.kill("SIGTERM");
  await exited;
}
