import { templates } from "./templates.js";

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
    heroLead: "Turn great outdoor work into",
    heroAccent: "a great first impression.",
    heroCopy: "A professional website that shows the quality of your projects, explains your services and makes it easier for homeowners to request an estimate.",
    goal: "Give homeowners a clear reason to choose your business.",
    needs: [
      { title: "Show the quality of your work", copy: "Organise completed projects into galleries so prospective customers can see the detail, materials and outdoor spaces you create." },
      { title: "Make services easy to understand", copy: "Give landscaping, hardscaping, pool care and other services their own clear descriptions, with relevant examples." },
      { title: "Make the next step simple", copy: "Help homeowners check your service areas and request an estimate with the information you need to respond." },
    ],
    features: [
      ["Project galleries", "Showcase completed work by project type, with before-and-after photos where appropriate."],
      ["Service pages", "Explain what you offer, from garden design to ongoing outdoor care."],
      ["Service areas", "Make it clear where your team works and how customers can reach you."],
      ["Estimate inquiries", "Create a straightforward inquiry flow for prospective projects."],
      ["Mobile experience", "Make photos, service details and contact options easy to use on a phone."],
      ["Local SEO foundations", "Structure service and location information to support search visibility."],
    ],
    manage: ["Add completed projects and photos", "Update services and service areas", "Publish business news and seasonal offers"],
    customCopy: "Whether you run a small landscaping team or a larger outdoor-living business, the website can be designed around your services, project portfolio and estimate process.",
    visualLabels: ["Show your projects", "Explain your services", "Request an estimate"],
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
    heroLead: "Make your artistry",
    heroAccent: "impossible to overlook.",
    heroCopy: "An elegant, easy-to-explore website that presents your portfolio, communicates your style and helps potential clients inquire about availability.",
    goal: "Let your work speak before the first conversation.",
    needs: [
      { title: "Present a distinctive portfolio", copy: "Give bridal, editorial and occasion work the visual space it deserves, with a consistent style that reflects your artistry." },
      { title: "Set clear expectations", copy: "Explain packages, travel, preparation and what clients can expect without relying on long exchanges over social media." },
      { title: "Turn interest into inquiries", copy: "Make it easy for prospective clients to share an event date, location and service requirements." },
    ],
    features: [
      ["Portfolio galleries", "Present selected bridal, editorial and occasion work in curated galleries."],
      ["Service and package pages", "Explain your offerings, approach and package details."],
      ["Artist profiles", "Introduce your experience, style and the person behind the work."],
      ["Booking inquiries", "Collect event details and availability requests in a clear inquiry flow."],
      ["Mobile-first presentation", "Make the portfolio easy to explore when visitors arrive from social media."],
      ["Journal and SEO foundations", "Support useful articles and searchable service information."],
    ],
    manage: ["Publish new portfolio work", "Update packages and service information", "Manage galleries and journal articles"],
    customCopy: "From independent bridal artists to beauty studios, your website can reflect your own creative identity, client experience and booking process.",
    visualLabels: ["Showcase your artistry", "Present your packages", "Invite booking inquiries"],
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
    heroLead: "Build patient trust",
    heroAccent: "before the first appointment.",
    heroCopy: "A professional dental website that introduces your practice, explains treatments clearly and helps prospective patients find the right way to contact your team.",
    goal: "Make your practice easier to understand and contact.",
    needs: [
      { title: "Build confidence in your practice", copy: "Introduce the dental team, facilities and approach to care with accurate, welcoming information." },
      { title: "Explain treatments clearly", copy: "Organise treatment information so patients can understand the services your practice offers and discuss their options with your team." },
      { title: "Simplify appointment inquiries", copy: "Make opening hours, contact details and appropriate appointment routes easy to find, especially on mobile." },
    ],
    features: [
      ["Treatment pages", "Organise practice-approved information about general, preventive and cosmetic dental services."],
      ["Dentist profiles", "Introduce your team with accurate, practice-approved qualifications and photographs."],
      ["Clinic information", "Present opening hours, location, accessibility and contact information."],
      ["Appointment inquiries", "Provide clear contact routes or integrate an appropriate booking provider."],
      ["Mobile accessibility", "Prioritise readable content, clear navigation and accessible contact options."],
      ["Local SEO foundations", "Structure clinic and treatment information to support local discoverability."],
    ],
    manage: ["Update treatment and clinic information", "Manage approved team profiles and images", "Publish practice news and patient information"],
    customCopy: "A dental practice website can be designed from scratch around your team, treatments, location and appointment workflow. Clinical records and sensitive patient information are outside ordinary website content management.",
    visualLabels: ["Meet the dental team", "Explore treatments", "Contact the practice"],
    privacyNote: "For dental projects, appointment and contact integrations are agreed separately. Ordinary website forms should not request sensitive medical information; any system handling patient data needs appropriate privacy and security review.",
    capabilities: ["Treatment pages", "Dentist profiles", "Clinic information", "Appointment inquiries"],
  },
];

export function findIndustry(slug) {
  return industries.find((industry) => industry.slug === slug);
}

export function getIndustryTemplates(slug) {
  return templates.filter((template) => template.industrySlug === slug);
}
