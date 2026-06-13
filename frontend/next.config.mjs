/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Autorise les photos de profil servies par le backend SportSee
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
        pathname: "/images/**",
      },
    ],
  },
};

export default nextConfig;
