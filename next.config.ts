/** @type {import('next').NextConfig} */
const withPWA = require('next-pwa')({
  dest: "public",
  disable: process.env.NODE_ENV === "development", // disable in dev
  register: true,
  skipWaiting: true,
})

const nextConfig = {
  experimental: {
    serverActions: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'img.freepik.com',
      },
      {
        protocol: 'https',
        hostname: 'brewcall.thisisgoingtobeanawesomeproject.com',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
      }
    ],
  },
}

module.exports = withPWA(nextConfig)
