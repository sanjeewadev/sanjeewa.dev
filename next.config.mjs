/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  devIndicators: false,
  poweredByHeader: false,
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
  async redirects() {
    // Preserve known old URLs without retaining the retired pages.
    return [
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/industries", destination: "/#studio", permanent: true },
      { source: "/industries/landscaping", destination: "/#studio", permanent: true },
      { source: "/industries/beauty", destination: "/#studio", permanent: true },
      { source: "/industries/dental", destination: "/#studio", permanent: true },
      { source: "/templates", destination: "/#studio", permanent: true },
      { source: "/website-management", destination: "/#studio", permanent: true },
      { source: "/coming-soon", destination: "/", permanent: true },
      { source: "/elinapix-case-study", destination: "/#project-elinapix", permanent: true },
      { source: "/dj-christerna-case-study", destination: "/#project-dj-christerna", permanent: true },
    ];
  },
};

export default nextConfig;
