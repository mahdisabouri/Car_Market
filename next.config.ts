/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com'],
    unoptimized: true, // Remove this if using Next.js Image optimization
  },
};

module.exports = nextConfig;