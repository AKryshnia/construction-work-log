/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Produce a minimal standalone server for the Docker runtime image.
  output: 'standalone',
};

module.exports = nextConfig;
