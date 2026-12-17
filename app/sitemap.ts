// app/sitemap.ts
//
// Tells search engines which pages exist. Blog articles are read from
// data/blogs.ts, so a new post appears here automatically — no need to edit
// this file when you publish.

import { MetadataRoute } from "next";
import { allBlogPosts } from "@/data/blogs";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Fixed pages: [path, how often it changes, importance 0–1]
  const staticPages: [string, MetadataRoute.Sitemap[number]["changeFrequency"], number][] = [
    ["", "weekly", 1],
    ["/services", "monthly", 0.9],
    ["/about", "monthly", 0.8],
    ["/web-application-development-company-in-nigeria", "monthly", 0.8],
    ["/website_design", "monthly", 0.7],
    ["/web_app_development", "monthly", 0.7],
    ["/mobile_app_development", "monthly", 0.7],
    ["/IT_Infrastructure", "monthly", 0.7],
    ["/blog", "weekly", 0.7],
    ["/faq", "monthly", 0.5],
    ["/contact", "yearly", 0.5],
  ];

  const pages = staticPages.map(([path, changeFrequency, priority]) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  // One entry per article, dated by its publish date
  const posts = allBlogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...pages, ...posts];
}
