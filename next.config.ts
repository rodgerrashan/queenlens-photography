import type { NextConfig } from "next";

const nextConfig: NextConfig = {

  images: {
    domains: ['www.queenlens.lk'],
  },

  
  /* config options here */
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/faq',
        destination: '/services#faq',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
