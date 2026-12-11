import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";
import { KashikariDivider } from "@/components/CulturalMotifs";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((entry) => entry.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="bg-[#FCF2E1] px-6 py-14 text-[#47161C]">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-sans text-xs font-semibold text-[#47161C]/75 hover:text-[#47161C]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to The Journal
        </Link>

        <header className="mt-6">
          <p className="font-sans text-xs font-semibold text-[#9F8B92]">
            {post.category} · {post.cityTag} · {post.publishedAt} ·{" "}
            {post.readTime}
          </p>
          <h1 className="mt-3 font-display text-3xl leading-tight text-[#47161C] sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 font-serif text-lg leading-relaxed text-[#47161C]/80">
            {post.excerpt}
          </p>
        </header>

        <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#47161C]/15 shadow-md">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        <blockquote className="my-10 border-l-2 border-[#C49A45] pl-6 font-serif text-xl italic leading-relaxed text-[#47161C]">
          &ldquo;{post.pullQuote}&rdquo;
        </blockquote>

        <div className="space-y-6 font-serif text-lg leading-[1.8] text-[#47161C]/90">
          {post.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="my-12">
          <KashikariDivider tone="dark" />
        </div>

        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#47161C] p-6 text-[#FCF2E1] sm:flex-row sm:items-center">
          <div>
            <p className="font-sans text-xs text-[#B5C8E6]">
              Taste the Story
            </p>
            <h2 className="font-display text-2xl text-[#FCF2E1]">
              {post.featuredBoxLabel}
            </h2>
          </div>
          <Link
            href="/menu"
            className="rounded-full bg-[#B5C8E6] px-6 py-3 font-sans text-xs font-semibold text-[#47161C] transition hover:bg-[#C8D7EE]"
          >
            View on Menu
          </Link>
        </div>
      </div>
    </article>
  );
}
