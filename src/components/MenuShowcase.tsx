"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
} from "@/data/menu";
import { useCityOrder } from "@/context/CityOrderContext";
import { BRANCHES } from "@/data/brand";

export function MenuCard({ item }: { item: MenuItem }) {
  const { city, addToBox } = useCityOrder();
  const priceLabel = item.prices[city] ?? "Available on Custom Inquiry";
  const inActiveCity = item.cities.includes(city);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#FCF2E1]/15 bg-[#320E13] transition hover:border-[#C49A45]/60">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#47161C]">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#320E13]/85 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
          {item.badges.slice(0, 2).map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-[#FCF2E1]/20 bg-[#47161C]/90 px-2.5 py-0.5 font-sans text-[11px] font-medium text-[#FCF2E1]"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-xl leading-snug text-[#FCF2E1]">
              {item.name}
            </h3>
          </div>
          <p className="mt-2 font-serif text-sm leading-relaxed text-[#FCF2E1]/75">
            {item.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#FCF2E1]/10 pt-4">
          <div>
            <span className="block font-sans text-sm font-semibold text-[#B5C8E6]">
              {priceLabel}
            </span>
            {!inActiveCity && (
              <span className="font-sans text-[11px] text-[#9F8B92]">
                Special order for {BRANCHES[city].shortName}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => addToBox(item)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#B5C8E6] px-4 py-2 font-sans text-xs font-semibold text-[#47161C] transition hover:bg-[#C8D7EE]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add to Box
          </button>
        </div>
      </div>
    </article>
  );
}

export function MenuShowcase({
  featuredOnly = false,
}: {
  featuredOnly?: boolean;
}) {
  const { city, branch } = useCityOrder();
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>("All");

  const items = MENU_ITEMS.filter((item) => {
    if (featuredOnly && !item.featured) return false;
    if (selectedCategory !== "All" && item.category !== selectedCategory)
      return false;
    return true;
  });

  // Prioritize items available in the currently selected city
  const sortedItems = [...items].sort((a, b) => {
    const aHas = a.cities.includes(city) ? 0 : 1;
    const bHas = b.cities.includes(city) ? 0 : 1;
    return aHas - bHas;
  });

  return (
    <div>
      {!featuredOnly && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#FCF2E1]/15 pb-6">
          <div className="flex flex-wrap gap-2">
            {MENU_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 font-sans text-xs font-medium transition ${
                    active
                      ? "bg-[#B5C8E6] text-[#47161C]"
                      : "border border-[#FCF2E1]/20 text-[#FCF2E1]/85 hover:border-[#C49A45]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <p className="font-sans text-xs text-[#FCF2E1]/75">
            Showing prices for{" "}
            <span className="font-semibold text-[#B5C8E6]">{branch.name}</span>{" "}
            ({branch.currency})
          </p>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sortedItems.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
