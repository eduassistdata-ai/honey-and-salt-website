import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";
import { BRAND } from "@/data/brand";
import { KashikariDivider } from "@/components/CulturalMotifs";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((entry) => entry.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `${BRAND.siteUrl}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [post.coverImage],
    },
  };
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

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `${BRAND.siteUrl}${post.coverImage}`,
    author: {
      "@type": "Organization",
      name: "Honey & Salt Culinary Team",
    },
    publisher: {
      "@type": "Organization",
      name: BRAND.name,
      logo: {
        "@type": "ImageObject",
        url: `${BRAND.siteUrl}${BRAND.logoPath}`,
      },
    },
    mainEntityOfPage: `${BRAND.siteUrl}/blog/${post.slug}`,
  };

  const faqJsonLd =
    post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <article className="bg-[#FCF2E1] px-6 py-14 text-[#47161C]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-sans text-xs font-semibold text-[#47161C]/75 hover:text-[#47161C]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to The Journal
          </Link>
          <Link
            href={`/${post.city}`}
            className="rounded-full border border-[#47161C]/20 bg-[#E9DAD7]/60 px-3 py-1 font-sans text-[11px] font-semibold text-[#47161C] hover:border-[#C49A45]"
          >
            Visit {post.cityTag} Site
          </Link>
        </div>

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

        {/* E-E-A-T / GEO Frequently Asked Questions */}
        {post.faqs.length > 0 && (
          <section className="mt-12 rounded-2xl border border-[#47161C]/15 bg-white/80 p-6 sm:p-8">
            <h2 className="font-display text-2xl text-[#47161C]">
              Frequently Asked Questions ({post.cityTag})
            </h2>
            <div className="mt-5 space-y-5">
              {post.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="border-b border-[#47161C]/10 pb-4 last:border-b-0 last:pb-0"
                >
                  <h3 className="font-display text-lg text-[#47161C]">
                    {faq.question}
                  </h3>
                  <p className="mt-1.5 font-serif text-sm leading-relaxed text-[#47161C]/80">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="my-12">
          <KashikariDivider tone="dark" />
        </div>

        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#47161C] p-6 text-[#FCF2E1] sm:flex-row sm:items-center">
          <div>
            <p className="font-sans text-xs text-[#B5C8E6]">
              Taste the Story · {post.cityTag}
            </p>
            <h2 className="font-display text-2xl text-[#FCF2E1]">
              {post.featuredBoxLabel}
            </h2>
          </div>
          <Link
            href="/catering"
            className="rounded-full bg-[#B5C8E6] px-6 py-3 font-sans text-xs font-semibold text-[#47161C] transition hover:bg-[#C8D7EE]"
          >
            Build Custom Spread
          </Link>
        </div>
      </div>
    </article>
  );
}
