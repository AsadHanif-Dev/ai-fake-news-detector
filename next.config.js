/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    MONGODB_URI: process.env.MONGODB_URI,
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  },
  // Azure App Service configuration
  output: 'standalone',
  poweredByHeader: false,
  compress: true,
}

module.exports = nextConfig
