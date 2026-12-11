"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, MapPin } from "lucide-react";
import { BRANCHES, BRAND, CityId } from "@/data/brand";
import { useCityOrder } from "@/context/CityOrderContext";

const NAV_LINKS = [
  { href: "/menu", label: "Menu" },
  { href: "/catering", label: "Catering & Grazing" },
  { href: "/blog", label: "Journal" },
  { href: "/locations", label: "Branches" },
];

const CITIES: CityId[] = ["lahore", "dubai", "houston"];

export function Navbar() {
  const pathname = usePathname();
  const { city, setCity, totalItems, setIsDrawerOpen } = useCityOrder();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#FCF2E1]/15 bg-[#47161C]/95 backdrop-blur-md">
      {/* Top Branch Websites & Currency Bar */}
      <div className="border-b border-[#FCF2E1]/10 bg-[#320E13] px-4 py-1.5 text-xs text-[#FCF2E1]/90">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 font-sans">
            <MapPin className="h-3.5 w-3.5 text-[#C49A45]" />
            <span className="text-[#FCF2E1]/80">Dedicated city websites:</span>
          </div>
          <div
            className="flex flex-wrap items-center gap-1.5 font-sans"
            role="group"
            aria-label="Select Honey & Salt branch city"
          >
            {CITIES.map((c) => {
              const active = city === c || pathname === `/${c}`;
              return (
                <Link
                  key={c}
                  href={`/${c}`}
                  onClick={() => setCity(c)}
                  className={`rounded-full px-3 py-0.5 text-xs font-medium transition ${
                    active
                      ? "bg-[#B5C8E6] text-[#47161C]"
                      : "text-[#FCF2E1]/80 hover:bg-[#FCF2E1]/10 hover:text-[#FCF2E1]"
                  }`}
                >
                  {c === "lahore" ? "Lahore DHA 6" : BRANCHES[c].shortName}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Navigation Row with Prominent Centered Logo */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-full border border-[#FCF2E1]/20 p-2 text-[#FCF2E1] hover:bg-[#FCF2E1]/10"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Left Desktop Links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.slice(0, 2).map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-serif text-sm tracking-wide transition ${
                  active
                    ? "text-[#B5C8E6] underline decoration-[#C49A45] underline-offset-8"
                    : "text-[#FCF2E1]/90 hover:text-[#B5C8E6]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Larger Centered Real Honey & Salt Logo */}
        <Link
          href="/"
          className="group flex flex-col items-center gap-1 focus:outline-none sm:flex-row sm:gap-3"
          aria-label="Honey & Salt Home"
        >
          <div className="relative h-16 w-16 overflow-hidden rounded-full border border-[#C49A45]/55 bg-[#47161C] p-1 shadow-md transition group-hover:scale-105 sm:h-[72px] sm:w-[72px]">
            <Image
              src={BRAND.logoPath}
              alt="Honey & Salt real logo"
              width={72}
              height={72}
              className="h-full w-full object-contain"
              priority
            />
          </div>
          <div className="text-center sm:text-left">
            <span className="block font-display text-xl leading-none tracking-wide text-[#FCF2E1] sm:text-2xl">
              Honey &amp; Salt
            </span>
            <span className="hidden font-sans text-[10px] tracking-widest text-[#C49A45] sm:block">
              LAHORE · DUBAI · HOUSTON
            </span>
          </div>
        </Link>

        {/* Right Desktop Links + Box Bag */}
        <div className="flex items-center gap-6">
          <nav
            className="hidden items-center gap-7 md:flex"
            aria-label="Secondary"
          >
            {NAV_LINKS.slice(2).map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-serif text-sm tracking-wide transition ${
                    active
                      ? "text-[#B5C8E6] underline decoration-[#C49A45] underline-offset-8"
                      : "text-[#FCF2E1]/90 hover:text-[#B5C8E6]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#B5C8E6] px-3.5 py-2 font-sans text-xs font-semibold text-[#47161C] transition hover:bg-[#C8D7EE]"
            aria-label="Open your curated box"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Your Box</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#47161C] px-1.5 text-[11px] text-[#FCF2E1]">
              {totalItems}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#FCF2E1]/15 bg-[#320E13] px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-lg text-[#FCF2E1] hover:text-[#B5C8E6]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-wrap gap-2 border-t border-[#FCF2E1]/10 pt-4">
              {CITIES.map((c) => (
                <Link
                  key={c}
                  href={`/${c}`}
                  onClick={() => {
                    setCity(c);
                    setMobileOpen(false);
                  }}
                  className="rounded-full border border-[#C49A45]/40 px-3 py-1 font-sans text-xs text-[#FCF2E1]"
                >
                  {BRANCHES[c].name}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
