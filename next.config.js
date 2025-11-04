/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable source maps in production, enable in development
  productionBrowserSourceMaps: false,

  // Configure turbopack (empty config to silence webpack warning)
  turbopack: {},

  // Configure webpack for optimizations (for when webpack is used)
  webpack: (config, { dev, isServer }) => {
    // Enable source maps in development
    if (dev && !isServer) {
      config.devtool = 'eval-source-map'
    }

    // Disable source maps in production
    if (!dev && !isServer) {
      config.devtool = false
    }

    return config
  },

  // Image optimization
  images: {
    formats: ['image/webp'],
  },

  // Experimental features for better performance
  experimental: {
    optimizeCss: true,
  },
}

// Bundle analyzer configuration
if (process.env.ANALYZE === 'true') {
  const withBundleAnalyzer = require('@next/bundle-analyzer')({
    enabled: true,
  })
  module.exports = withBundleAnalyzer(nextConfig)
} else {
  module.exports = nextConfig
}
