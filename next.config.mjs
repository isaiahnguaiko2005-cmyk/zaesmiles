/** @type {import('next').NextConfig} */
const nextConfig = {
  // The media kit now lives on /ugc; keep old links working.
  async redirects() {
    return [{ source: "/partnerships", destination: "/ugc#sponsored", permanent: false }];
  },
  images: {
    unoptimized: false,
  },
};

export default nextConfig;
