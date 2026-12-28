import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import nextConfig from "../next.config.mjs";
import { projects } from "../src/data/projects.js";
import { capabilities } from "../src/data/capabilities.js";
import { journey } from "../src/data/journey.js";
let passed = 0;
function check(name, fn) {
  fn();
  passed++;
  console.log("PASS " + name);
}
const ids = (items, key) => items.map((item) => item[key]);

check("Portfolio projects have stable unique anchors and complete descriptions", () => {
  assert.deepEqual(ids(projects, "id"), [
    "project-jglow", "project-smartone", "project-elinapix",
    "project-dj-christerna", "project-fixmate",
  ]);
  for (const project of projects) {
    assert.ok(project.name && project.context && project.summary);
    assert.ok(project.contributions.length >= 2);
  }
});
check("Project screenshots refer to existing public assets with accessible descriptions", () => {
  for (const project of projects) {
    for (const image of [project.cover, ...(project.screenshots ?? [])].filter(Boolean)) {
      assert.ok(image.src.startsWith("/assets/"));
      assert.ok(image.alt && image.width > 0 && image.height > 0);
      assert.ok(statSync(new URL("../public" + image.src, import.meta.url)).size > 0);
    }
  }
});
check("Project links use HTTPS and only published websites", () => {
  assert.deepEqual(projects.flatMap((project) => project.website ? [project.website] : []), [
    "https://jglowmakeup.com", "https://elinapix.com", "https://djchristerna.com/",
  ]);
});
check("Knowledge covers all six agreed disciplines with concise descriptions", () => {
  assert.deepEqual(ids(capabilities, "id"), [
    "software-web", "databases-business-systems", "cloud-infrastructure",
    "delivery-testing", "business-project-analysis", "it-troubleshooting",
  ]);
  assert.equal(new Set(ids(capabilities, "title")).size, capabilities.length);
  for (const area of capabilities) {
    assert.ok(area.title && area.description.trim());
    assert.ok(area.description.length <= 350);
  }
});
check("Journey distinguishes independent work, education and completed training", () => {
  assert.deepEqual(ids(journey, "id"), [
    "independent-development", "software-engineering-diploma",
    "aws-cloud-quest", "salesforce-business-analysis",
  ]);
  assert.equal(journey[0].date, "Ongoing");
  assert.equal(journey[1].dateTime, "2025-11");
  assert.equal(journey[2].dateTime, "2026-05");
  assert.equal(journey[3].date, "Completed");
  for (const entry of journey) {
    assert.ok(entry.title && entry.date && entry.description);
  }
});
check("Every retained public asset is nonempty and referenced by the portfolio", () => {
  const expected = new Set([
    "/assets/me/sanjeewa-vipula-kumara-freelance-web-developer.webp",
    "/favicon.svg", "/site.webmanifest", "/og-image.jpg",
    ...projects.flatMap(project =>
      [project.cover, ...(project.screenshots ?? [])].filter(Boolean).map(image => image.src)
    ),
  ]);
  const root = fileURLToPath(new URL("../public/", import.meta.url));
  const actual = readdirSync(root, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => {
      const path = join(entry.parentPath, entry.name);
      assert.ok(statSync(path).size > 0, path);
      return "/" + relative(root, path).split(sep).join("/");
    });
  assert.deepEqual(new Set(actual), expected);
  const hero = readFileSync(new URL("../src/components/Hero.js", import.meta.url), "utf8");
  assert.ok(hero.includes("/assets/me/sanjeewa-vipula-kumara-freelance-web-developer.webp"));
  const manifest = JSON.parse(readFileSync(new URL("../public/site.webmanifest", import.meta.url), "utf8"));
  for (const icon of manifest.icons) assert.ok(expected.has(icon.src));
});
const redirects = await nextConfig.redirects();
check("Retired pages have unique permanent redirects to relevant portfolio destinations", () => {
  assert.deepEqual(Object.fromEntries(redirects.map(({ source, destination }) => [source, destination])), {
    "/contact": "/#contact",
    "/industries": "/#studio",
    "/industries/landscaping": "/#studio",
    "/industries/beauty": "/#studio",
    "/industries/dental": "/#studio",
    "/templates": "/#studio",
    "/website-management": "/#studio",
    "/coming-soon": "/",
    "/elinapix-case-study": "/#project-elinapix",
    "/dj-christerna-case-study": "/#project-dj-christerna",
  });
  assert.equal(redirects.length, 10);
  assert.ok(redirects.every(redirect => redirect.permanent));
});
console.log(`${passed} site regression checks passed.`);
