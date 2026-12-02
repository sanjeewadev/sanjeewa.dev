import { industries } from "@/data/industries";

export default function sitemap() {
  const base = "https://sanjeewa.dev";
  return [
    { url: base + "/", changeFrequency: "weekly", priority: 1 },
    { url: base + "/industries", changeFrequency: "monthly", priority: 0.9 },
    ...industries.map(({ slug }) => ({
      url: base + "/industries/" + slug,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
    { url: base + "/website-management", changeFrequency: "monthly", priority: 0.8 },
    { url: base + "/contact", changeFrequency: "monthly", priority: 0.8 },
    { url: base + "/dj-christerna-case-study", changeFrequency: "monthly", priority: 0.8 },
    { url: base + "/elinapix-case-study", changeFrequency: "monthly", priority: 0.8 },
  ];
}
