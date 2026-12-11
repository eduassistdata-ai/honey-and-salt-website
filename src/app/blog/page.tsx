"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BLOG_POSTS, BlogPost } from "@/data/blog";
import { KashikariDivider } from "@/components/CulturalMotifs";

const CATEGORIES: ("All" | BlogPost["category"])[] = [
  "All",
  "Three-City Stories",
  "Clean Baking",
  "Tablescaping & Events",
  "Lahori Heritage",
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | BlogPost["category"]
  >("All");

  const filtered =
    activeCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === activeCategory);

  const [featured, ...rest] = filtered;

  return (
    <div className="bg-[#FCF2E1] px-6 py-16 text-[#47161C]">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-sans text-xs font-semibold text-[#9F8B92]">
            The Dastarkhwan Journal
          </p>
          <h1 className="mt-2 font-display text-4xl text-[#47161C] sm:text-5xl">
            Stories From Our Kitchens
          </h1>
          <p className="mt-3 font-serif text-lg text-[#47161C]/80">
            Reflections on Lahori hospitality, 100% halal clean-label baking,
            and hosting unforgettable gatherings in DHA Phase 6, Dubai, and
            Houston.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 font-sans text-xs font-semibold transition ${
                  active
                    ? "bg-[#47161C] text-[#FCF2E1]"
                    : "border border-[#47161C]/20 text-[#47161C] hover:border-[#C49A45]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="my-10">
          <KashikariDivider tone="dark" />
        </div>

        {featured && (
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid overflow-hidden rounded-3xl border border-[#47161C]/15 bg-[#47161C] text-[#FCF2E1] transition hover:border-[#C49A45] lg:grid-cols-12"
          >
            <div className="relative aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[360px]">
              <Image
                src={featured.coverImage}
                alt={featured.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-between p-8 lg:col-span-6 lg:p-12">
              <div>
                <span className="inline-block rounded-full bg-[#B5C8E6] px-3 py-1 font-sans text-[11px] font-semibold text-[#47161C]">
                  Featured · {featured.category}
                </span>
                <h2 className="mt-4 font-display text-3xl leading-snug text-[#FCF2E1]">
                  {featured.title}
                </h2>
                <p className="mt-3 font-serif text-base leading-relaxed text-[#FCF2E1]/80">
                  {featured.excerpt}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#FCF2E1]/15 pt-4 font-sans text-xs text-[#B5C8E6]">
                <span>
                  {featured.cityTag} · {featured.readTime}
                </span>
                <span className="underline decoration-[#C49A45] underline-offset-4">
                  Read Story
                </span>
              </div>
            </div>
          </Link>
        )}

        {rest.length > 0 && (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#47161C]/15 bg-white/80 transition hover:border-[#C49A45]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-sans text-[11px] font-semibold text-[#9F8B92]">
                      {post.category} · {post.readTime}
                    </p>
                    <h3 className="mt-2 font-display text-xl leading-snug text-[#47161C]">
                      {post.title}
                    </h3>
                    <p className="mt-2 font-serif text-sm text-[#47161C]/75">
                      {post.excerpt}
                    </p>
                  </div>
                  <span className="mt-4 font-sans text-xs font-semibold text-[#47161C] underline decoration-[#C49A45] underline-offset-4">
                    Read Story
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
