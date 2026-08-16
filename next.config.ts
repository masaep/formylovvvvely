/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true, // Use for static export / Vercel fine with this for local images
  },
  // Three.js needs transpiling for proper ESM resolution in Next.js
  transpilePackages: ["three"],
};

export default nextConfig;
