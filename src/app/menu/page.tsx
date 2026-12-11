"use client";

import React from "react";
import { useCityOrder } from "@/context/CityOrderContext";
import { BRANCHES, CityId } from "@/data/brand";
import { MenuShowcase } from "@/components/MenuShowcase";
import { MenuVideoReel } from "@/components/MenuVideoReel";
import { KashikariDivider } from "@/components/CulturalMotifs";

const CITIES: CityId[] = ["lahore", "dubai", "houston"];

export default function MenuPage() {
  const { city, setCity, branch } = useCityOrder();

  return (
    <div className="bg-[#47161C] px-6 py-14 text-[#FCF2E1]">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-4xl text-[#FCF2E1] sm:text-5xl">
              The Kitchen Menu
            </h1>
            <p className="mt-3 max-w-2xl font-serif text-base text-[#FCF2E1]/80">
              Small-batch stuffed cookies, layered brownies, chicken tikka
              rolls, Kashmiri chai, and bespoke grazing platters—crafted 100%
              halal without seed oils or artificial dyes.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 rounded-full border border-[#FCF2E1]/20 bg-[#320E13] p-1.5">
            {CITIES.map((c) => {
              const active = city === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCity(c)}
                  className={`rounded-full px-4 py-2 font-sans text-xs font-semibold transition ${
                    active
                      ? "bg-[#B5C8E6] text-[#47161C]"
                      : "text-[#FCF2E1]/80 hover:text-[#FCF2E1]"
                  }`}
                >
                  {BRANCHES[c].shortName} ({BRANCHES[c].currency})
                </button>
              );
            })}
          </div>
        </div>

        <div className="my-8 rounded-2xl border border-[#C49A45]/35 bg-[#320E13] p-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-xl text-[#FCF2E1]">
                {branch.name}
              </h2>
              <p className="font-serif text-sm text-[#FCF2E1]/75">
                {branch.addressLabel} · {branch.hours}
              </p>
            </div>
            <span className="inline-flex w-fit rounded-full bg-[#B5C8E6]/15 px-3.5 py-1.5 font-sans text-xs text-[#B5C8E6]">
              {branch.orderingMode}
            </span>
          </div>
        </div>

        <div className="mb-10 mt-8">
          <MenuVideoReel />
        </div>

        <KashikariDivider tone="light" />

        <div className="mt-10">
          <MenuShowcase />
        </div>
      </div>
    </div>
  );
}
