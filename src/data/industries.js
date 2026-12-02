import { templates } from "./templates";

// Stable slugs are public URLs. Keep these unchanged when updating display copy.
export const industries = [
  {
    slug: "landscaping",
    name: "Landscaping & Outdoor Services",
    shortName: "Landscaping",
    audience: "Landscaping companies, pool maintenance businesses and outdoor contractors",
    summary: "Showcase your projects, explain your services and make estimate inquiries easier.",
    headline: "Show the quality of your outdoor work.",
    description: "Professional websites for landscaping, hardscaping, pool care and outdoor-living businesses.",
    tone: "forest",
    capabilities: ["Project galleries", "Service pages", "Service areas", "Estimate inquiries"],
  },
  {
    slug: "beauty",
    name: "Beauty & Makeup Artists",
    shortName: "Beauty",
    audience: "Makeup artists, bridal specialists and beauty studios",
    summary: "Present your artistry, introduce your services and make booking inquiries simple.",
    headline: "Let your artistry make the first impression.",
    description: "Professional websites for makeup artists, bridal specialists and beauty businesses.",
    tone: "sand",
    capabilities: ["Portfolio galleries", "Service and package pages", "Artist profiles", "Booking inquiries"],
  },
  {
    slug: "dental",
    name: "Dental & Dentistry",
    shortName: "Dentistry",
    audience: "Private dental clinics and cosmetic dentistry practices",
    summary: "Build patient confidence, explain treatments and simplify appointment inquiries.",
    headline: "Build patient trust before the first appointment.",
    description: "Professional websites for dental practices, with clear treatment information and easy ways to contact the clinic.",
    tone: "clinical",
    capabilities: ["Treatment pages", "Dentist profiles", "Clinic information", "Appointment inquiries"],
  },
];

export function findIndustry(slug) {
  return industries.find((industry) => industry.slug === slug);
}

export function getIndustryTemplates(slug) {
  return templates.filter((template) => template.industrySlug === slug);
}
