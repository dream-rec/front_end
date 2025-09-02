import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 移除 output: "export" 以启用服务器模式
  images: {
    unoptimized: true,
  },
  typescript: {
    // ignoreBuildErrors: true,
  },
  // 外部包配置（新版本语法）
  serverExternalPackages: [],
};

export default nextConfig;
