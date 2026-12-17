import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Data Al-Qur'an diambil dari API aplikasi Qur'an milik sendiri (app-quran)
  async rewrites() {
    return [{ source: "/quran-api/:path*", destination: "https://app-quran.vercel.app/api/:path*" }];
  },
};

export default nextConfig;
