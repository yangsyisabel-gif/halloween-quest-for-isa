/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
  // 如果部署在子路径，需要设置 basePath
  // basePath: '/halloween-quest-for-isa',
  // assetPrefix: '/halloween-quest-for-isa',
}

module.exports = nextConfig

