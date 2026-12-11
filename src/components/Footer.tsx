"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, Sparkles } from "lucide-react";
import { BRANCHES, BRAND } from "@/data/brand";
import { InstagramIcon } from "@/components/CulturalMotifs";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-[#47161C]/15 bg-[#B5C8E6] text-[#47161C]">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Brand & Real Cloche Server Illustration */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-[#47161C]/25 bg-[#47161C] p-2">
                <Image
                  src={BRAND.clochePath}
                  alt="Honey & Salt hospitality server illustration"
                  width={80}
                  height={80}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h2 className="font-display text-2xl text-[#47161C]">
                  Honey &amp; Salt
                </h2>
                <p
                  className="font-urdu text-lg text-[#47161C]/75"
                  lang="ur"
                  dir="rtl"
                >
                  {BRAND.urduSeal} · {BRAND.urduHospitality}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm font-serif text-sm leading-relaxed text-[#47161C]/85">
              {BRAND.culturalSubline}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={BRANCHES.lahore.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#47161C]/25 bg-[#FCF2E1]/60 px-3.5 py-1.5 font-sans text-xs font-medium text-[#47161C] hover:bg-[#FCF2E1]"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                @honeyandsaltofficial (LHR)
              </a>
              <a
                href={BRANCHES.houston.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#47161C]/25 bg-[#FCF2E1]/60 px-3.5 py-1.5 font-sans text-xs font-medium text-[#47161C] hover:bg-[#FCF2E1]"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                @honeyandsalthouston (HTX)
              </a>
            </div>
          </div>

          {/* Dedicated City Websites Directory */}
          <div className="grid gap-6 sm:grid-cols-3 lg:col-span-5">
            {(["lahore", "dubai", "houston"] as const).map((key) => {
              const b = BRANCHES[key];
              return (
                <div key={key}>
                  <Link
                    href={`/${key}`}
                    className="font-display text-base text-[#47161C] underline decoration-[#47161C]/35 underline-offset-4 hover:decoration-[#47161C]"
                  >
                    {b.shortName} Site
                  </Link>
                  <p className="mt-1.5 font-serif text-xs leading-relaxed text-[#47161C]/80">
                    {b.addressLabel}
                  </p>
                  <p className="mt-2 font-sans text-[11px] font-semibold text-[#47161C]/70">
                    {b.currency} · {b.hours}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Newsletter Signup */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-lg text-[#47161C]">
              Receive drop alerts &amp; stories
            </h3>
            <p className="mt-1 font-serif text-xs text-[#47161C]/80">
              Seasonal Eid, Ramadan &amp; cookie-drop announcements across
              Lahore, Dubai, and Houston.
            </p>
            {subscribed ? (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#47161C] px-4 py-2 font-sans text-xs font-medium text-[#FCF2E1]">
                <Check className="h-4 w-4 text-[#B5C8E6]" />
                You&apos;re on the list.
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="mt-4 space-y-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address for Honey & Salt updates"
                  className="w-full rounded-full border border-[#47161C]/25 bg-[#FCF2E1] px-4 py-2.5 font-sans text-xs text-[#47161C] placeholder:text-[#9F8B92] focus:border-[#47161C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#47161C] px-5 py-2.5 font-sans text-xs font-semibold text-[#FCF2E1] transition hover:bg-[#320E13]"
                >
                  Sign Up
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright, SEO Links & Subtle Made by Atech Credit */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#47161C]/15 pt-6 text-xs text-[#47161C]/80 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-4 font-sans sm:justify-start">
            <span>
              © {new Date().getFullYear()} Honey &amp; Salt · Lahore DHA 6,
              Dubai &amp; Houston
            </span>
            <Link href="/blog" className="hover:text-[#47161C]">
              Journal
            </Link>
            <a href="/llms.txt" className="hover:text-[#47161C]">
              llms.txt
            </a>
            <a href="/sitemap.xml" className="hover:text-[#47161C]">
              Sitemap
            </a>
          </div>

          <a
            href="https://builtbyatech.vercel.app/?client=Honey+%26+Salt"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#47161C]/25 bg-[#47161C] px-3.5 py-1 font-sans text-[11px] font-medium text-[#FCF2E1] transition hover:bg-[#320E13]"
          >
            <Sparkles className="h-3 w-3 text-[#C49A45]" />
            <span>
              Made for <strong>Honey &amp; Salt</strong> by{" "}
              <strong className="text-[#B5C8E6] underline decoration-[#C49A45]/70 underline-offset-2">
                Atech
              </strong>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
