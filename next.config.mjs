/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Désactive ESLint pendant le build
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Désactive aussi TypeScript si vous en avez
    ignoreBuildErrors: true,
  },
};

export default nextConfig;