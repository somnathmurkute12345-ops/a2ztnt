/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
     
        {
        protocol: 'https',
        hostname: 'i.pinimg.com', // Main Pinterest image storage server
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.pinimg.com', // Wildcard fallback for regional pin subdomains
        port: '',
        pathname: '/**',
      },
      {protocol: 'https', hostname: 'in.pinterest.com', port: '', pathname: '/**'}, // Pinterest's main domain for pins
    ],
  },
};

export default nextConfig;