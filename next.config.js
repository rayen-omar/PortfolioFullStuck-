/** @type {import('next').NextConfig} */
const nextConfig = {
    // Configuration des images distantes
    images: {
      remotePatterns: [
        { protocol: 'https', hostname: 'images.unsplash.com' },
        { protocol: 'https', hostname: 'via.placeholder.com' },
      ],
      formats: ['image/webp', 'image/avif'],
    },
  
    // Optimisation des performances
    compress: true,
    poweredByHeader: false,
  
    // Déploiement en mode standalone
    output: 'standalone',
  
    // Configuration TypeScript stricte
    typescript: {
      ignoreBuildErrors: false,
    },
  
    // Turbopack est activé par défaut en Next.js 16
  };
  
  module.exports = nextConfig;
  