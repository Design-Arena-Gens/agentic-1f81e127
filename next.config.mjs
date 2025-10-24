/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'cdn.openai.com' },
      { protocol: 'https', hostname: 'replicate.delivery' }
    ]
  },
  experimental: {
    typedRoutes: true
  }
};

export default nextConfig;
