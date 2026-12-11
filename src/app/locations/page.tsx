"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Clock, Send } from "lucide-react";
import { BRANCHES, BRAND, CityId } from "@/data/brand";
import { useCityOrder } from "@/context/CityOrderContext";
import { InstagramIcon, KashikariDivider } from "@/components/CulturalMotifs";

const CITIES: CityId[] = ["lahore", "dubai", "houston"];

export default function LocationsPage() {
  const { city, setCity } = useCityOrder();

  return (
    <div className="bg-[#47161C] px-6 py-16 text-[#FCF2E1]">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h1 className="font-display text-4xl text-[#FCF2E1] sm:text-5xl">
            Lahore DHA 6 · Dubai · Houston
          </h1>
          <p className="mt-3 font-serif text-lg text-[#FCF2E1]/80">
            Select a kitchen below to lock your active currency, localized menu,
            and direct concierge channel.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {CITIES.map((key) => {
            const b = BRANCHES[key];
            const isActive = city === key;
            return (
              <section
                key={key}
                className={`flex flex-col justify-between rounded-3xl border p-7 transition ${
                  isActive
                    ? "border-[#B5C8E6] bg-[#320E13] shadow-2xl"
                    : "border-[#FCF2E1]/15 bg-[#320E13]/70"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans text-xs font-semibold text-[#C49A45]">
                      {b.country} · {b.currency}
                    </span>
                    {isActive && (
                      <span className="rounded-full bg-[#B5C8E6] px-3 py-0.5 font-sans text-[11px] font-semibold text-[#47161C]">
                        Active Kitchen
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 font-display text-2xl text-[#FCF2E1]">
                    {b.name}
                  </h2>
                  <p className="mt-2 font-serif text-sm text-[#FCF2E1]/80">
                    {b.tagline}
                  </p>

                  <div className="mt-5 space-y-3 border-t border-[#FCF2E1]/10 pt-5 text-xs">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B5C8E6]" />
                      <span className="font-sans text-[#FCF2E1]/85">
                        {b.addressLabel} ({b.neighborhoods})
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B5C8E6]" />
                      <span className="font-sans text-[#FCF2E1]/85">
                        {b.hours}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-1.5 border-t border-[#FCF2E1]/10 pt-4 font-serif text-xs text-[#FCF2E1]/75">
                    {b.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setCity(key)}
                    className={`w-full rounded-full px-5 py-2.5 font-sans text-xs font-semibold transition ${
                      isActive
                        ? "bg-[#B5C8E6] text-[#47161C]"
                        : "border border-[#FCF2E1]/25 text-[#FCF2E1] hover:border-[#B5C8E6]"
                    }`}
                  >
                    {isActive ? "Selected as Active Kitchen" : `Switch to ${b.shortName}`}
                  </button>
                  <div className="flex gap-2">
                    <a
                      href={b.instagramDmUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#FCF2E1]/20 px-4 py-2 font-sans text-xs text-[#FCF2E1] hover:bg-[#FCF2E1]/10"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Order via DM
                    </a>
                    <a
                      href={b.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#FCF2E1]/20 px-4 py-2 font-sans text-xs text-[#FCF2E1] hover:bg-[#FCF2E1]/10"
                    >
                      <InstagramIcon className="h-3.5 w-3.5" />
                      Instagram
                    </a>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <div className="my-14">
          <KashikariDivider tone="light" />
        </div>

        <div className="rounded-3xl bg-[#B5C8E6] p-8 text-[#47161C] sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl text-[#47161C]">
                Retail &amp; Coffee Partners
              </h2>
              <p className="mt-1 font-serif text-sm text-[#47161C]/85">
                Find our small-batch bakes alongside specialty coffee and chai
                at partner cafés: {BRAND.partners.map((p) => p.name).join(", ")}.
              </p>
            </div>
            <Link
              href="/catering"
              className="shrink-0 rounded-full bg-[#47161C] px-6 py-3 font-sans text-xs font-semibold text-[#FCF2E1]"
            >
              Wholesale &amp; Pop-Up Inquiries
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
