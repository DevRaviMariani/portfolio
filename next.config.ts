import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  agentRules: false,
  output: "export",
  trailingSlash: true,
  basePath: isGitHubPages ? "/portfolio" : "",
  assetPrefix: isGitHubPages ? "/portfolio/" : undefined,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_PORTFOLIO_BASE_PATH: isGitHubPages ? "/portfolio" : "" },
};

export default nextConfig;
