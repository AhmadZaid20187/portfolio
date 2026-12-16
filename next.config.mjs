/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  experimental: {
    serverActions: {
      // Room for a 2 MB project image upload from the admin dashboard.
      bodySizeLimit: '3mb',
    },
  },
};

export default nextConfig;
