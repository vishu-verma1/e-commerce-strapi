/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "1337", // Add the port if your Strapi server runs on a specific port
        pathname: "/uploads/**", // Allow images from the /uploads/ directory
      },
    ],
  },
};

module.exports = nextConfig;