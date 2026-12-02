// Add a new record here to publish another template. For image-based
// previews, set previewImage to a local asset in public/assets/templates/.
// Existing illustrated previews are retained until full-resolution captures exist.
export const templates = [
  {
    id: "terrain-outdoor-co",
    name: "Terrain Outdoor Co.",
    industry: "Home & outdoor services",
    industrySlug: "landscaping",
    category: "Landscaping · Outdoor Services",
    description:
      "A premium multi-page website direction for landscaping, hardscaping, pool care, and outdoor-living businesses.",
    liveUrl: "https://landscaping-hardscaping-pool-maintena.netlify.app/",
    preview: "terrain",
    tone: "forest",
    tags: ["Next.js", "Responsive", "Multi-page"],
    bestFor: "Landscaping, garden design and outdoor service businesses",
  },
  {
    id: "elara-vale",
    name: "Elara Vale",
    industry: "Beauty & creative",
    industrySlug: "beauty",
    category: "Makeup Artistry · Bridal & Editorial",
    description:
      "An editorial portfolio and service website with CMS-managed work, services, journal content, enquiries, and a refined beauty-led presentation.",
    liveUrl: "https://makeup-artist-website-template.netlify.app/",
    preview: "elara",
    tone: "sand",
    tags: ["Next.js", "Payload CMS", "Editorial Portfolio"],
    bestFor: "Makeup artists, beauty professionals and creative portfolios",
  },
];

export function findTemplate(id) {
  return templates.find((template) => template.id === id);
}
