// app/blog/page.tsx
import { Metadata } from 'next';
import BlogClient from './BlogClient';

// Single source of truth for the article list. This page used to keep its own
// copy of all six posts, so adding or editing a post meant changing two files
// (and forgetting one would make the blog index and article pages disagree).
import { allBlogPosts } from '@/data/blogs';

export const generateMetadata = (): Metadata => {
  return {
    // The root layout's title template adds "| LO Platforms" to the end
    title: "Blog: Web Application Development & Digital Strategy Insights",
    description: "Practical guides on web application development, custom software, timelines, and digital strategy for businesses and founders in Lagos, Nigeria.",
    keywords: [
      "web application development", "web app vs website", "web application vs WordPress",
      "Lagos web development", "Nigeria web application company", "custom software Nigeria",
      "how long to build a web app", "MVP development Lagos", "Nigerian payment integration",
      "web app cost Nigeria"
    ],
    authors: [{ name: "LO Platforms" }],
    openGraph: {
      title: "Blog: Web Application Development & Digital Strategy Insights",
      description: "Discover practical guides on web application development, custom software, timelines, and digital strategy for Lagos businesses.",
      images: [{ url: allBlogPosts[0].image, alt: "Web Application Development Blog" }],
      locale: "en_NG",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      images: [allBlogPosts[0].image],
    },
    alternates: {
      canonical: "/blog",
    },
  };
};

export default function BlogPage() {
  return <BlogClient blogPosts={allBlogPosts} />;
}
