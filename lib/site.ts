const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelUrl ? `https://${vercelUrl}` : (process.env.GITHUB_ACTIONS === "true" ? "https://devravimariani.github.io/portfolio" : "https://devravimariani.vercel.app"))
).replace(/\/$/, "");
