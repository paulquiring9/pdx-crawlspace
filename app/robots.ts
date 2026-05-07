export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://pdxcrawlspace.com/sitemap.xml",
  };
}
