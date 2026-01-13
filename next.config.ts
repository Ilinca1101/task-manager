/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
    turbo: false,  // dezactivează Turbopack
  },
};

module.exports = nextConfig;
