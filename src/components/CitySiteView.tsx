"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Clock, Sparkles, BookOpen } from "lucide-react";
import { BRANCHES, BRAND, CityId } from "@/data/brand";
import { BLOG_POSTS } from "@/data/blog";
import { useCityOrder } from "@/context/CityOrderContext";
import {
  InstagramIcon,
  JharokhaFrame,
  KashikariDivider,
  LahoreBackdrop,
} from "@/components/CulturalMotifs";
import { MenuShowcase } from "@/components/MenuShowcase";
import { MenuVideoReel } from "@/components/MenuVideoReel";

export function CitySiteView({ cityId }: { cityId: CityId }) {
  const { setCity } = useCityOrder();
  const branch = BRANCHES[cityId];
  const cityBlogs = BLOG_POSTS.filter((p) => p.city === cityId);

  useEffect(() => {
    setCity(cityId);
  }, [cityId, setCity]);

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: `${BRAND.name} — ${branch.name}`,
    description: branch.seoDescription,
    url: `${BRAND.siteUrl}${branch.sitePath}`,
    image: `${BRAND.siteUrl}${BRAND.logoPath}`,
    priceRange: branch.currency,
    servesCuisine: ["Halal Bakery", "Gourmet Cookies", "Kashmiri Chai", "Catering"],
    areaServed: branch.geoAreas,
    sameAs: [branch.instagramUrl],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd),
        }}
      />

      {/* Dedicated City Hero with Lahore Heritage Backdrop */}
      <section className="relative overflow-hidden bg-[#47161C] px-6 pb-20 pt-12 text-[#FCF2E1]">
        <LahoreBackdrop tone="dark" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C49A45]/50 bg-[#320E13] px-4 py-1.5 font-sans text-xs text-[#FCF2E1]">
              <MapPin className="h-3.5 w-3.5 text-[#C49A45]" />
              <span>
                {branch.name} · {branch.country} ({branch.currency})
              </span>
            </div>

            <h1 className="font-display text-4xl leading-[1.15] text-[#FCF2E1] sm:text-5xl">
              {branch.heroTitle}
            </h1>

            <p className="mt-4 max-w-xl font-serif text-lg leading-relaxed text-[#FCF2E1]/85">
              {branch.heroDescription}
            </p>

            <div className="mt-6 space-y-2 text-xs text-[#FCF2E1]/80">
              <p className="flex items-center gap-2 font-sans">
                <Clock className="h-3.5 w-3.5 text-[#B5C8E6]" />
                {branch.hours}
              </p>
              <p className="flex items-center gap-2 font-sans">
                <Sparkles className="h-3.5 w-3.5 text-[#C49A45]" />
                {branch.orderingMode}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/catering"
                className="rounded-full bg-[#B5C8E6] px-7 py-3 font-sans text-sm font-semibold text-[#47161C] transition hover:bg-[#C8D7EE]"
              >
                Build Custom Catering Menu
              </Link>
              <a
                href={branch.instagramDmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#FCF2E1]/35 px-6 py-3 font-sans text-sm font-medium text-[#FCF2E1] transition hover:border-[#C49A45] hover:bg-[#320E13]"
              >
                <InstagramIcon className="h-4 w-4" />
                Order on {branch.instagramHandle}
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md lg:col-span-5">
            <JharokhaFrame>
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={
                    cityId === "lahore"
                      ? "/images/menu/cookies-hero.jpg"
                      : cityId === "dubai"
                      ? "/images/editorial/grazing-tables.png"
                      : "/images/editorial/about-baking.jpg"
                  }
                  alt={`Honey & Salt ${branch.name}`}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </JharokhaFrame>
          </div>
        </div>
      </section>

      {/* Looping Menu Baking Reel */}
      <section className="bg-[#320E13] px-6 py-16 text-[#FCF2E1]">
        <div className="mx-auto max-w-6xl">
          <MenuVideoReel />
        </div>
      </section>

      {/* Dedicated City Menu & Pricing */}
      <section className="bg-[#47161C] px-6 py-20 text-[#FCF2E1]">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <h2 className="font-display text-3xl text-[#FCF2E1] sm:text-4xl">
              {branch.shortName} Menu &amp; Pricing ({branch.currency})
            </h2>
            <p className="mt-2 font-serif text-base text-[#FCF2E1]/80">
              Add items to your curated box to copy your {branch.shortName} order
              + website link directly into {branch.instagramHandle} Instagram DM.
            </p>
          </div>
          <MenuShowcase />
        </div>
      </section>

      {/* City-Personalized E-E-A-T Blogs & GEO Service Areas */}
      <section className="bg-[#FCF2E1] px-6 py-20 text-[#47161C]">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-sans text-xs font-semibold text-[#9F8B92]">
                <BookOpen className="h-3.5 w-3.5 text-[#C49A45]" />
                <span>{branch.shortName} Local E-E-A-T Guides</span>
              </div>
              <h2 className="mt-1 font-display text-3xl text-[#47161C] sm:text-4xl">
                Journal Stories for {branch.name}
              </h2>
            </div>
            <Link
              href="/blog"
              className="rounded-full bg-[#47161C] px-5 py-2.5 font-sans text-xs font-semibold text-[#FCF2E1]"
            >
              All 9 Journal Stories
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {cityBlogs.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#47161C]/15 bg-white/85 transition hover:border-[#C49A45]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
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
                    Read {branch.shortName} Guide
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="my-14">
            <KashikariDivider tone="dark" />
          </div>

          {/* Local GEO Service Areas Strip */}
          <div className="rounded-3xl bg-[#B5C8E6] p-8 text-[#47161C]">
            <h3 className="font-display text-2xl text-[#47161C]">
              Serving {branch.shortName} Neighborhoods &amp; Events
            </h3>
            <p className="mt-1 font-serif text-sm text-[#47161C]/85">
              {branch.statusNote}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {branch.geoAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full bg-[#FCF2E1] px-3.5 py-1.5 font-sans text-xs font-medium text-[#47161C]"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
