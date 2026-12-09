/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/:path*', has: [{ type: 'host', value: 'www[.]lucas[.]santillan[.]pro' }], destination: 'https://lucas.santillan.pro/:path*', permanent: true },
      { source: '/,/en', destination: '/', permanent: true },
      { source: '/%2C/en', destination: '/', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
    ],
  },
};
module.exports = nextConfig;
