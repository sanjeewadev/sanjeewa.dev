// Starting prices are USD estimates; scope and third-party costs are agreed separately.
export const websitePackages = [
  {
    id: "professional",
    name: "Professional Website",
    price: "$1,000",
    summary: "For a polished business or portfolio website with a focused set of pages.",
    features: ["Brand-led responsive design", "Essential service and contact pages", "Inquiry functionality and technical SEO", "Launch and domain configuration"],
  },
  {
    id: "business",
    name: "Business Website + CMS",
    price: "$1,500",
    summary: "For businesses that need to update their own website content.",
    features: ["Professional multi-page website", "Tailored content management dashboard", "Editable services, media or portfolio", "Content editing walkthrough"],
    featured: true,
  },
  {
    id: "custom",
    name: "Custom Website",
    price: "$2,000",
    summary: "For larger sites or requirements that need a more tailored approach.",
    features: ["Custom design and page structure", "Tailored content models as needed", "Booking or integration requirements scoped separately", "Launch testing and handover"],
  },
];

export const pricingAnswer = "Professional website projects start at $1,000 USD, business websites with a content management dashboard at $1,500 USD, and more tailored projects at $2,000 USD. The final quote depends on scope, content and functionality. Domain, hosting and third-party costs are separate.";

export function findWebsitePackage(id) {
  return websitePackages.find((item) => item.id === id);
}
