/** @type {import('next').NextConfig} */
const nextConfig = {
  // The media kit now lives on /ugc; keep old links working.
  async redirects() {
    return [
      { source: "/partnerships", destination: "/ugc#sponsored", permanent: false },
      // Coaching was taken down; old links go home.
      { source: "/coaching", destination: "/", permanent: false },
    ];
  },
  images: {
    unoptimized: false,
  },
};

export default nextConfig;
