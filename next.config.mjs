/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [{ source: "/templates", destination: "/industries", permanent: true }];
  },
};

export default nextConfig;
