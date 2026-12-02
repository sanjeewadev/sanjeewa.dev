import { findTemplate } from "./templates.js";
import { findIndustry } from "./industries.js";
import { findWebsitePackage } from "./websitePackages.js";

const services = new Map([
  ["development", "Website Development"],
  ["management", "Website Management"],
  ["maintenance", "Website Maintenance"],
]);
const carePlans = new Map([
  ["essential", "Essential Care"],
  ["business", "Business Care"],
  ["premium", "Premium Care"],
]);

// Do not reflect arbitrary query values into the form. More specific
// catalog selections take priority over generic service selections.
export function resolveInquiry(search) {
  const query = new URLSearchParams(search);
  const template = findTemplate(query.get("template"));
  const industry = findIndustry(template?.industrySlug || query.get("industry"));
  const websitePackage = findWebsitePackage(query.get("package"));
  const care = query.get("service") === "maintenance" ? carePlans.get(query.get("care")) : undefined;
  const service = template || industry || websitePackage
    ? "Website Development"
    : services.get(query.get("service")) || "";
  let message = "";
  if (template) {
    message = `I'm interested in the ${template.name} website concept. I'd like to discuss adapting it for my business.`;
  } else if (industry) {
    message = `I'm interested in website development for my business (${industry.name}). I'd like to discuss my requirements.`;
  } else if (websitePackage) {
    message = `I'm interested in the ${websitePackage.name} package. I'd like to discuss the scope and a project quote.`;
  } else if (care) {
    message = `I'm interested in the ${care} maintenance plan. I'd like to discuss my current website.`;
  } else if (service === "Website Management") {
    message = "I'd like to discuss a website with a content management dashboard.";
  } else if (service === "Website Maintenance") {
    message = "I'd like to discuss ongoing technical care for my website.";
  }
  return { service, message };
}
