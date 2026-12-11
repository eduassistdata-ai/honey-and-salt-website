"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { BRANCHES, BRAND } from "@/data/brand";
import { BLOG_POSTS } from "@/data/blog";
import { useCityOrder } from "@/context/CityOrderContext";
import {
  JharokhaFrame,
  KashikariDivider,
  LahoreBackdrop,
} from "@/components/CulturalMotifs";
import { MenuShowcase } from "@/components/MenuShowcase";
import { MenuVideoReel } from "@/components/MenuVideoReel";

export default function HomePage() {
  const { branch } = useCityOrder();
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const activeTestimonial = BRAND.testimonials[testimonialIndex];

  const cycleTestimonial = (dir: -1 | 1) => {
    setTestimonialIndex(
      (prev) =>
        (prev + dir + BRAND.testimonials.length) % BRAND.testimonials.length
    );
  };

  return (
    <div>
      {/* 1. HERO BAND: Deep Burgundy + Real Theme + Lahore Architectural Backdrop */}
      <section className="relative overflow-hidden bg-[#47161C] px-6 pb-20 pt-10 sm:pt-16">
        <LahoreBackdrop tone="dark" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#C49A45]/45 bg-[#320E13] px-4 py-1.5 font-sans text-xs text-[#FCF2E1]">
              <MapPin className="h-3.5 w-3.5 text-[#C49A45]" />
              <span>Active Kitchen: {branch.name}</span>
            </div>

            <h1 className="font-display text-4xl leading-[1.15] text-[#FCF2E1] sm:text-5xl lg:text-[3.35rem]">
              Small-batch, clean &amp; halal cookies. Catering and tablescapes
              to match.
            </h1>

            <p className="mt-5 max-w-xl font-serif text-lg leading-relaxed text-[#FCF2E1]/85">
              Born from four-sister kitchens in Lahore and mama-led craft in
              Houston—bringing molten stuffed cookies, Kashmiri chai, and
              architectural dawat tablescapes to{" "}
              <span className="text-[#B5C8E6]">
                Lahore (DHA Phase 6), Dubai, and Houston
              </span>
              .
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/catering"
                className="rounded-full bg-[#B5C8E6] px-7 py-3.5 font-sans text-sm font-semibold text-[#47161C] transition hover:bg-[#C8D7EE]"
              >
                Book Now
              </Link>
              <Link
                href="/menu"
                className="rounded-full border border-[#FCF2E1]/35 px-7 py-3.5 font-sans text-sm font-medium text-[#FCF2E1] transition hover:border-[#C49A45] hover:bg-[#320E13]"
              >
                Explore {branch.shortName} Menu
              </Link>
            </div>

            {/* Quiet Urdu Heritage Seal */}
            <div className="mt-10 flex items-center gap-4 border-t border-[#FCF2E1]/15 pt-6">
              <span
                className="font-urdu text-2xl text-[#C49A45]/90"
                lang="ur"
                dir="rtl"
              >
                {BRAND.urduSeal}
              </span>
              <p className="font-serif text-xs italic text-[#FCF2E1]/75">
                {branch.tagline}
              </p>
            </div>
          </motion.div>

          {/* Right Mughal Jharokha Arch Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto w-full max-w-md lg:col-span-5"
          >
            <JharokhaFrame>
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/images/menu/cookies-hero.jpg"
                  alt="Honey & Salt small-batch halal cookies"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#320E13]/90 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display text-xl text-[#FCF2E1]">
                      Small-Batch Heritage
                    </p>
                    <p className="font-sans text-xs text-[#B5C8E6]">
                      100% Halal · Zero Seed Oils · Real Butter &amp; Sea Salt
                    </p>
                  </div>
                </div>
              </div>
            </JharokhaFrame>
          </motion.div>
        </div>

        {/* Partners Strip (Matching Original Site's "Our Partners" Section) */}
        <div className="mx-auto mt-20 max-w-6xl border-t border-[#FCF2E1]/15 pt-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <h2 className="font-display text-2xl text-[#FCF2E1]">
              Our Partners &amp; Stockists
            </h2>
            <div className="flex flex-wrap gap-3">
              {BRAND.partners.map((partner) => (
                <div
                  key={partner.name}
                  className="rounded-full border border-[#FCF2E1]/20 bg-[#320E13] px-4 py-2 text-xs"
                >
                  <span className="font-display text-[#FCF2E1]">
                    {partner.name}
                  </span>
                  <span className="ml-2 font-sans text-[#9F8B92]">
                    {partner.city}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT BAND: Cream Outer + Periwinkle Signature Card (Faithful to Original Layout) */}
      <section className="bg-[#FCF2E1] px-6 py-20 text-[#47161C]">
        <div className="mx-auto max-w-5xl">
          {/* Overhead Real Baking Photo */}
          <div className="relative mx-auto aspect-[16/9] w-full max-w-4xl overflow-hidden rounded-t-3xl border border-[#47161C]/15 shadow-lg">
            <Image
              src="/images/editorial/about-baking.jpg"
              alt="Inside the Honey & Salt small-batch bakery kitchen"
              fill
              className="object-cover"
            />
          </div>

          {/* Periwinkle About Card */}
          <div className="relative -mt-12 mx-auto max-w-3xl rounded-3xl border border-[#47161C]/15 bg-[#B5C8E6] p-8 shadow-xl sm:p-12">
            <div className="grid gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8">
                <h2 className="font-display text-3xl text-[#47161C] sm:text-4xl">
                  About Honey &amp; Salt
                </h2>
                <p className="mt-4 font-serif text-base leading-relaxed text-[#47161C]/90">
                  In Lahore, four sisters built Honey &amp; Salt around thick,
                  molten-centered cookies, Lotus blondies, and dawat grazing
                  platters shared across DHA Phase 6 and Gulberg. In Houston,
                  our mama-run micro-wholesale bakery pairs clean 100% halal
                  baking—no added seed oils, artificial food dyes, or corn
                  syrup—with chicken tikka rolls and Kashmiri chai.
                </p>
                <p className="mt-3 font-serif text-base leading-relaxed text-[#47161C]/90">
                  Now uniting{" "}
                  <strong className="font-semibold">
                    Lahore DHA 6, Dubai, and Houston
                  </strong>
                  , every box carries timeless Lahori{" "}
                  <em>mehman-nawazi</em>.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/locations"
                    className="rounded-full bg-[#47161C] px-6 py-2.5 font-sans text-xs font-semibold text-[#FCF2E1] transition hover:bg-[#320E13]"
                  >
                    View Our Three Cities
                  </Link>
                  <Link
                    href="/blog"
                    className="rounded-full border border-[#47161C]/35 px-6 py-2.5 font-sans text-xs font-semibold text-[#47161C] transition hover:bg-[#FCF2E1]/60"
                  >
                    Read Our Story
                  </Link>
                </div>
              </div>

              {/* Overlapping Polaroid Cookie Accent */}
              <div className="mx-auto w-48 rotate-2 rounded-xl bg-[#FCF2E1] p-2.5 shadow-lg md:col-span-4">
                <div className="relative aspect-square overflow-hidden rounded-lg">
                  <Image
                    src="/images/menu/pack-6.png"
                    alt="Small-batch 6 pack cookies"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="mt-2 text-center font-serif text-xs italic text-[#47161C]">
                  Small-batch, every drop
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LOOPING BAKING REEL & SIGNATURES PREVIEW */}
      <section className="bg-[#47161C] px-6 py-20 text-[#FCF2E1]">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16">
            <MenuVideoReel />
          </div>

          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-3xl text-[#FCF2E1] sm:text-4xl">
                Signatures for {branch.name}
              </h2>
              <p className="mt-2 max-w-xl font-serif text-base text-[#FCF2E1]/80">
                Switch cities in the top bar to preview localized{" "}
                {branch.currency} pricing, Lahore DHA 6 favorites, Dubai
                gifting, and Houston clean-label drops.
              </p>
            </div>
            <Link
              href="/menu"
              className="rounded-full bg-[#B5C8E6] px-6 py-3 font-sans text-xs font-semibold text-[#47161C] transition hover:bg-[#C8D7EE]"
            >
              View Full Menu
            </Link>
          </div>

          <MenuShowcase featuredOnly />

          <div className="mt-16">
            <KashikariDivider tone="light" />
          </div>

          {/* 4. WHAT WE OFFER (Preserving Cloche Illustration + 4 Pillars) */}
          <div className="mt-12 text-center">
            <div className="mx-auto mb-4 h-20 w-20 overflow-hidden rounded-full border border-[#C49A45]/40 bg-[#FCF2E1]/10 p-2">
              <Image
                src={BRAND.clochePath}
                alt="Honey & Salt cloche hospitality icon"
                width={80}
                height={80}
                className="h-full w-full object-contain"
              />
            </div>
            <h2 className="font-display text-3xl text-[#FCF2E1] sm:text-4xl">
              What we offer
            </h2>
            <p className="mx-auto mt-2 max-w-lg font-serif text-base text-[#FCF2E1]/80">
              From intimate dawat platters to multi-hundred-guest grazing tables
              and corporate breakrooms.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Cookies & Bakes",
                desc: "Small-batch, halal, no seed oils or synthetic dyes.",
                img: "/images/menu/drop-3ct.png",
                href: "/menu",
              },
              {
                title: "Grazing Tables",
                desc: "Styled spreads & Lahori brass tablescapes that steal the show.",
                img: "/images/editorial/grazing-tables.png",
                href: "/catering",
              },
              {
                title: "Dawat Catering",
                desc: "Sweet and savory trays—from chicken tikka rolls to cakesicles.",
                img: "/images/editorial/offer-badge.png",
                href: "/catering",
              },
              {
                title: "Corporate & Chai",
                desc: "Office treat boxes, client gifting, and live Kashmiri chai bars.",
                img: "/images/editorial/corporate-catering.png",
                href: "/catering",
              },
            ].map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group overflow-hidden rounded-2xl border border-[#FCF2E1]/15 bg-[#320E13] p-4 transition hover:border-[#B5C8E6]/60"
              >
                <div className="relative mb-4 aspect-square overflow-hidden rounded-xl bg-[#47161C]">
                  <Image
                    src={card.img}
                    alt={card.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-display text-xl text-[#FCF2E1]">
                  {card.title}
                </h3>
                <p className="mt-1.5 font-serif text-sm text-[#FCF2E1]/75">
                  {card.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS & THE DASTARKHWAN JOURNAL (BLOG PREVIEW) */}
      <section className="bg-[#FCF2E1] px-6 py-20 text-[#47161C]">
        <div className="mx-auto max-w-5xl">
          {/* Testimonial Carousel */}
          <div className="rounded-3xl border border-[#47161C]/15 bg-[#E9DAD7]/55 p-8 text-center sm:p-12">
            <Sparkles className="mx-auto mb-4 h-5 w-5 text-[#C49A45]" />
            <blockquote className="mx-auto max-w-2xl font-serif text-xl italic leading-relaxed text-[#47161C] sm:text-2xl">
              &ldquo;{activeTestimonial.quote}&rdquo;
            </blockquote>
            <p className="mt-5 font-sans text-xs font-semibold tracking-wide text-[#9F8B92]">
              — {activeTestimonial.author} · {activeTestimonial.location}
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => cycleTestimonial(-1)}
                className="rounded-full bg-[#B5C8E6] p-2.5 text-[#47161C] transition hover:bg-[#C8D7EE]"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => cycleTestimonial(1)}
                className="rounded-full bg-[#B5C8E6] p-2.5 text-[#47161C] transition hover:bg-[#C8D7EE]"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="my-16">
            <KashikariDivider tone="dark" />
          </div>

          {/* Journal / Blog Preview */}
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-sans text-xs font-semibold text-[#9F8B92]">
                <BookOpen className="h-3.5 w-3.5 text-[#C49A45]" />
                <span>The Dastarkhwan Journal</span>
              </div>
              <h2 className="mt-1 font-display text-3xl text-[#47161C] sm:text-4xl">
                Stories, Recipes &amp; Gatherings
              </h2>
            </div>
            <Link
              href="/blog"
              className="rounded-full bg-[#47161C] px-6 py-2.5 font-sans text-xs font-semibold text-[#FCF2E1] transition hover:bg-[#320E13]"
            >
              Read All Articles
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#47161C]/15 bg-white/75 transition hover:border-[#C49A45]"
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
                    <h3 className="mt-2 font-display text-xl leading-snug text-[#47161C] group-hover:text-[#47161C]/80">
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

          {/* Three Dedicated City Websites Strip */}
          <div className="mt-16 grid gap-4 rounded-2xl border border-[#47161C]/15 bg-[#47161C] p-6 text-[#FCF2E1] md:grid-cols-3">
            {(["lahore", "dubai", "houston"] as const).map((key) => {
              const b = BRANCHES[key];
              return (
                <Link
                  key={key}
                  href={`/${key}`}
                  className="group rounded-xl border border-[#FCF2E1]/10 bg-[#320E13] p-5 transition hover:border-[#C49A45]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg text-[#FCF2E1]">
                      {b.name}
                    </h3>
                    <span className="rounded-full bg-[#B5C8E6]/15 px-2.5 py-0.5 font-sans text-[10px] font-semibold text-[#B5C8E6]">
                      {b.currency}
                    </span>
                  </div>
                  <p className="mt-1 font-serif text-xs text-[#FCF2E1]/75">
                    {b.neighborhoods}
                  </p>
                  <p className="mt-3 font-sans text-[11px] font-semibold text-[#C49A45] group-hover:underline">
                    Open {b.shortName} Website ({b.instagramHandle})
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
