import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { CONDITIONS_DETAIL } from "@/lib/conditions-data";
import { TREATMENTS_DETAIL } from "@/lib/treatments-data";
import { BLOG_POSTS } from "@/lib/blog-data";

const BASE_URL = "";

interface SitemapEntry {
  path: string;
  changefreq?: "weekly" | "monthly" | "daily";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/conditions", changefreq: "monthly", priority: "0.9" },
          { path: "/treatments", changefreq: "monthly", priority: "0.9" },
          { path: "/online-consultation", changefreq: "monthly", priority: "0.9" },
          { path: "/home-visit", changefreq: "monthly", priority: "0.9" },
          { path: "/about", changefreq: "monthly", priority: "0.7" },
          { path: "/contact", changefreq: "monthly", priority: "0.7" },
          { path: "/faq", changefreq: "monthly", priority: "0.6" },
          { path: "/book-appointment", changefreq: "weekly", priority: "0.95" },
          { path: "/blog", changefreq: "weekly", priority: "0.8" },
          ...CONDITIONS_DETAIL.map((c) => ({ path: `/conditions/${c.slug}`, changefreq: "monthly" as const, priority: "0.8" })),
          ...TREATMENTS_DETAIL.map((t) => ({ path: `/treatments/${t.slug}`, changefreq: "monthly" as const, priority: "0.8" })),
          ...BLOG_POSTS.map((p) => ({ path: `/blog/${p.slug}`, changefreq: "monthly" as const, priority: "0.7" })),
        ];

        const urls = entries.map(
          (e) =>
            `  <url>\n    <loc>${BASE_URL}${e.path}</loc>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
