import assert from "node:assert/strict";
import { statSync } from "node:fs";
import { projects } from "../src/data/projects.js";
import { capabilities } from "../src/data/capabilities.js";
import { journey } from "../src/data/journey.js";
import { industries, findIndustry, getIndustryTemplates } from "../src/data/industries.js";
import { templates, findTemplate } from "../src/data/templates.js";
import { websitePackages, pricingAnswer, findWebsitePackage } from "../src/data/websitePackages.js";
import { siteFaq } from "../src/data/siteFaq.js";
import { resolveInquiry } from "../src/data/inquiries.js";

let passed = 0;
function check(name, fn) {
  fn();
  passed++;
  console.log("PASS " + name);
}
const inquiry = (entries = []) => resolveInquiry(new Map(entries));
const ids = (items, key) => items.map((item) => item[key]);

check("Industry slugs are unique and include all launch industries", () => {
  const slugs = ids(industries, "slug");
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of ["landscaping", "beauty", "dental"]) assert.ok(findIndustry(slug));
  assert.equal(findIndustry("unknown"), undefined);
});
check("Industry content and capabilities are complete", () => {
  for (const item of industries) {
    for (const key of ["name", "summary", "heroLead", "heroAccent", "heroCopy", "goal", "customCopy"]) assert.ok(item[key]);
    for (const key of ["capabilities", "needs", "features", "manage", "visualLabels"]) assert.ok(item[key].length);
  }
});
check("Every concept has a unique ID, real HTTPS destination and known industry", () => {
  assert.equal(new Set(ids(templates, "id")).size, templates.length);
  for (const item of templates) {
    assert.ok(findIndustry(item.industrySlug));
    assert.ok(item.liveUrl.startsWith("https://"));
    assert.ok(getIndustryTemplates(item.industrySlug).includes(item));
    assert.equal(findTemplate(item.id), item);
  }
  assert.ok(getIndustryTemplates("landscaping").some((item) => item.id === "terrain-outdoor-co"));
  assert.ok(getIndustryTemplates("beauty").some((item) => item.id === "elara-vale"));
});
check("Package IDs and advertised prices agree with the FAQ", () => {
  assert.equal(new Set(ids(websitePackages, "id")).size, websitePackages.length);
  for (const item of websitePackages) {
    assert.equal(findWebsitePackage(item.id), item);
    assert.ok(pricingAnswer.includes(item.price));
  }
  assert.ok(siteFaq.some(([, answer]) => answer === pricingAnswer));
  assert.equal(new Set(siteFaq.map(([question]) => question)).size, siteFaq.length);
});
check("Default and unknown query values do not populate the form", () => {
  assert.deepEqual(inquiry(), { service: "", message: "" });
  assert.deepEqual(inquiry([["industry","<script>"],["service","toString"],["template","unknown"],["package","unknown"]]), { service: "", message: "" });
});
check("All industry inquiries select development and identify the industry", () => {
  for (const item of industries) {
    const result = inquiry([["industry",item.slug]]);
    assert.equal(result.service, "Website Development");
    assert.ok(result.message.includes(item.name));
  }
});
check("A valid concept takes priority over conflicting generic selections", () => {
  for (const item of templates) {
    const result = inquiry([["template",item.id],["industry","dental"],["service","maintenance"],["care","premium"]]);
    assert.equal(result.service, "Website Development");
    assert.ok(result.message.includes(item.name));
  }
});
check("Package inquiries identify the selected package", () => {
  for (const item of websitePackages) {
    const result = inquiry([["package",item.id]]);
    assert.equal(result.service, "Website Development");
    assert.ok(result.message.includes(item.name));
  }
});
check("CMS inquiries select Website Management", () => {
  const result = inquiry([["service","management"]]);
  assert.equal(result.service, "Website Management");
  assert.ok(result.message.includes("content management dashboard"));
});
check("Maintenance inquiries identify the correct care plan", () => {
  for (const [id,name] of [["essential","Essential Care"],["business","Business Care"],["premium","Premium Care"]]) {
    const result = inquiry([["service","maintenance"],["care",id]]);
    assert.equal(result.service, "Website Maintenance");
    assert.ok(result.message.includes(name));
  }
});
check("Unknown maintenance plan is not reflected in the message", () => {
  const result = inquiry([["service","maintenance"],["care","arbitrary value"]]);
  assert.equal(result.service, "Website Maintenance");
  assert.ok(!result.message.includes("arbitrary value"));
});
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
console.log(`${passed} site regression checks passed.`);
