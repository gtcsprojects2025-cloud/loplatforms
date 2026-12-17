// app/blog/BlogClient.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock, Calendar, User, TrendingUp } from 'lucide-react';
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { blogCopy } from "@/lib/i18n/copy/blog";
import type { BlogPost } from "@/data/blogs";
import NewsletterForm from "@/app/components/newsletterForm";

export default function BlogClient({ blogPosts }: { blogPosts: BlogPost[] }) {
  const { locale } = useLocale();
  const copy = blogCopy[locale];

  const localizedPosts = blogPosts.map((post) => ({
    ...post,
    ...(copy.posts[post.slug] ?? blogCopy.en.posts[post.slug]),
  }));

  const featured = localizedPosts[0];
  const regularPosts = localizedPosts.slice(1);

  // Derive unique categories from posts
  const categories = Array.from(new Set(localizedPosts.map((p) => p.category)));

  // Category chips used to look clickable (pointer cursor, hover colour) but did
  // nothing. They now filter the list; clicking the active chip clears it.
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const filteredPosts = activeCategory
    ? localizedPosts.filter((p) => p.category === activeCategory)
    : null;

  return (
    <div className="bg-gray-100 text-black min-h-screen pt-20">
      
      {/* Hero Section with Background Image */}
      <section className="relative h-[50vh] flex items-center bg-gray-900 overflow-hidden">
        <Image
          src="/images/blog-hero.webp"
          alt=""
          fill
          sizes="100vw"
          quality={60}
          loading="eager"
          fetchPriority="high"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black/80" />

        <div className="relative z-10 max-w-[90%] mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex text-white items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-medium tracking-widest mb-4">
            {copy.ui.badge}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
            {copy.ui.title}
          </h1>
          <p className="text-gray-200 max-w-xl mx-auto">
            {copy.ui.subtitle}
          </p>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <div className="max-w-[90%] mx-auto px-4 sm:px-6 py-16">
        <div className="grid lg:grid-cols-12 gap-10">
          
          {/* Main Content */}
          <div className="lg:col-span-8">
            <div className="mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{copy.ui.latest}</h2>
            </div>

            {/* Featured Post — hidden while a category filter is active.
                (It used to open in a new tab via target="_blank"; internal
                links should stay in the same tab.) */}
            {!filteredPosts && (
            <div className="mb-12">
              <Link href={`/blog/${featured.slug}`} className="group block">
                <div className="relative h-[380px] rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500">
                  
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    quality={60}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent md:opacity-70 group-hover:opacity-100 transition-all duration-500" />

                  {/* Category Tag */}
                  <div className="absolute top-6 left-6 px-4 py-2 bg-white/95 text-sm font-medium rounded-2xl z-10">
                    {featured.category}
                  </div>

                  {/* Content that appears on hover */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-4">
                      {featured.title}
                    </h2>
                    
                    <div className="md:flex items-center gap-4 text-sm text-gray-300">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" /> {featured.author}
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" /> {featured.date}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" /> {featured.readTime}
                      </div>
                    </div>

                    <div className="mt-6 inline-flex items-center gap-2 text-red-400 font-medium">
                      {copy.ui.readArticle} 
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                    </div>
                  </div>
                </div>
              </Link>
            </div>
            )}

            {/* Regular Posts Grid (or every post in the chosen category) */}
            <div className="grid md:grid-cols-2 gap-8">
              {(filteredPosts ?? regularPosts).map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-10">

              {/* Recommended */}
              <div className="bg-white rounded-2xl p-6 shadow-md">
                <div className="flex items-center gap-2 mb-6">
                  <TrendingUp className="text-red-500" />
                  <h3 className="text-xl font-bold">{copy.ui.recommended}</h3>
                </div>
                {regularPosts.map((post) => (
                  <TrendingItem key={post.id} post={post} />
                ))}
              </div>

              {/* Categories */}
              <div className="bg-white rounded-2xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-5">{copy.ui.categories}</h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => {
                    const isActive = activeCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActiveCategory(isActive ? null : cat)}
                        className={`px-4 py-2 rounded-xl text-sm transition-all ${
                          isActive
                            ? "bg-red-600 text-white"
                            : "bg-gray-100 hover:bg-red-50 hover:text-red-600"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Newsletter */}
              <div className="bg-gradient-to-br from-gray-900 to-black text-white rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-3">{copy.ui.newsletterTitle}</h3>
                <p className="text-gray-400 mb-6 text-sm">
                  {copy.ui.newsletterDescription}
                </p>
                <NewsletterForm
                  placeholder={copy.ui.newsletterPlaceholder}
                  buttonLabel={copy.ui.subscribe}
                  inputClassName="w-full bg-white/10 border border-white/20 rounded-2xl px-5 py-3.5 mb-3 focus:outline-none focus:border-red-500"
                  buttonClassName="w-full bg-red-600 hover:bg-red-700 py-3.5 rounded-2xl font-medium transition"
                />
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ====================== Reusable Components ====================== */

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group">
      <div className="bg-white text-black rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1 h-full flex flex-col">
        <div className="relative h-56 overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            quality={60}
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute top-4 left-4 px-3 py-1 text-xs font-medium bg-white/95 rounded-lg">
            {post.category}
          </div>
        </div>

        <div className="p-6 flex-1 flex flex-col">
          <h3 className="font-bold text-xl leading-tight mb-3 group-hover:text-red-600 transition-colors line-clamp-3">
            {post.title}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3 flex-1">
            {post.excerpt}
          </p>
          <div className="text-xs text-gray-500 flex items-center justify-between mt-auto pt-4 border-t">
            <span>{post.date}</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {post.readTime}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

function TrendingItem({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group flex gap-4 mb-6 last:mb-0">
      <div className="relative w-20 h-16 rounded-xl overflow-hidden flex-shrink-0">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="80px"
          quality={60}
          className="object-cover group-hover:scale-105 transition"
        />
      </div>
      <div>
        <h4 className="line-clamp-2 text-sm font-medium group-hover:text-red-600 transition">
          {post.title}
        </h4>
        <p className="text-[10px] text-gray-500 mt-1.5">
          {post.date} • {post.readTime}
        </p>
      </div>
    </Link>
  );
}