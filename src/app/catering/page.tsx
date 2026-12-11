"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Check,
  Sparkles,
  Copy,
  GripVertical,
  Plus,
  Minus,
  Trash2,
  Phone,
} from "lucide-react";
import { BRANCHES, BRAND, CityId } from "@/data/brand";
import { MENU_CATEGORIES, MENU_ITEMS, MenuCategory, MenuItem } from "@/data/menu";
import { useCityOrder } from "@/context/CityOrderContext";
import {
  InstagramIcon,
  JharokhaFrame,
  KashikariDivider,
  LahoreBackdrop,
} from "@/components/CulturalMotifs";

const EVENT_TYPES = [
  "Wedding / Dholki / Mehndi Grazing Table",
  "Corporate Event & Office Breakroom",
  "Client / Eid / Holiday Gifting Boxes",
  "Live Kashmiri Chai & Cookie Station",
  "Private Dawat / High Tea",
];

const BUDGET_TIERS: Record<CityId, string[]> = {
  lahore: [
    "Rs. 25,000 – 60,000 (Intimate Dawat / Boxes)",
    "Rs. 60,000 – 150,000 (Dholki / High Tea Spread)",
    "Rs. 150,000+ (Full Wedding / Corporate Tablescape)",
    "Custom Quote Needed",
  ],
  dubai: [
    "AED 1,500 – 3,500 (Curated Boxes / Majlis)",
    "AED 3,500 – 8,000 (Grazing Table & Chai Bar)",
    "AED 8,000+ (Corporate / Full Event Tablescaping)",
    "Custom Quote Needed",
  ],
  houston: [
    "$1,000 – $2,500 (Grazing Table / Office Spread)",
    "$2,500 – $5,000 (Full Tablescaping & Chai Station)",
    "$5,000+ (Large Wedding / Multi-Day Corporate)",
    "I don't have a set budget",
  ],
};

interface SelectedTrayItem {
  item: MenuItem;
  trays: number;
}

export default function CateringPage() {
  const { city, setCity, branch } = useCityOrder();
  const [paletteCategory, setPaletteCategory] = useState<MenuCategory>("All");
  const [trayItems, setTrayItems] = useState<SelectedTrayItem[]>([
    { item: MENU_ITEMS[0], trays: 2 },
    { item: MENU_ITEMS[11], trays: 1 },
  ]);
  const [isDragOver, setIsDragOver] = useState(false);

  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [guestCount, setGuestCount] = useState("40–60 guests");
  const [budget, setBudget] = useState(BUDGET_TIERS[city][0]);
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCitySwitch = (nextCity: CityId) => {
    setCity(nextCity);
    setBudget(BUDGET_TIERS[nextCity][0]);
  };

  const addMenuItemToTray = (item: MenuItem) => {
    setTrayItems((prev) => {
      const exists = prev.find((t) => t.item.id === item.id);
      if (exists) {
        return prev.map((t) =>
          t.item.id === item.id ? { ...t, trays: t.trays + 1 } : t
        );
      }
      return [...prev, { item, trays: 1 }];
    });
  };

  const updateTrays = (id: string, delta: number) => {
    setTrayItems((prev) =>
      prev
        .map((t) => (t.item.id === id ? { ...t, trays: t.trays + delta } : t))
        .filter((t) => t.trays > 0)
    );
  };

  const removeTrayItem = (id: string) => {
    setTrayItems((prev) => prev.filter((t) => t.item.id !== id));
  };

  const handleDragStart = (e: React.DragEvent, itemId: string) => {
    e.dataTransfer.setData("text/plain", itemId);
    e.dataTransfer.effectAllowed = "copy";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const itemId = e.dataTransfer.getData("text/plain");
    const found = MENU_ITEMS.find((m) => m.id === itemId);
    if (found) addMenuItemToTray(found);
  };

  const paletteItems = MENU_ITEMS.filter(
    (m) => paletteCategory === "All" || m.category === paletteCategory
  );

  const customMenuLines =
    trayItems.length > 0
      ? trayItems
          .map(
            (t) =>
              `• ${t.trays}x ${t.item.name} (${
                t.item.prices[city] ?? "Custom quote"
              })`
          )
          .join("\n")
      : "• Chef's curated assortment";

  const cityWebsiteUrl = `${BRAND.siteUrl}${branch.sitePath}`;

  const inquiryText = `Assalam o Alaikum Honey & Salt (${branch.name}),\n\nCustom Catering Order Inquiry:\n• Name: ${
    name || "Guest"
  }${phone ? `\n• Callback Phone: ${phone}` : ""}\n• Occasion: ${eventType}\n• Guests: ${guestCount}\n• Date: ${
    date || "Flexible"
  }\n• Budget Tier: ${budget}\n\nCustom Selected Menu:\n${customMenuLines}\n\n• Notes: ${
    notes || "None"
  }\n• Website: ${cityWebsiteUrl}`;

  const copyInquiry = async () => {
    try {
      await navigator.clipboard.writeText(inquiryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 4500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#47161C] text-[#FCF2E1]">
      {/* Hero with Subtle Lahore Architectural Backdrop */}
      <section className="relative overflow-hidden px-6 py-16">
        <LahoreBackdrop tone="dark" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-display text-4xl leading-tight text-[#FCF2E1] sm:text-5xl">
              Build Your Own Catering Menu &amp; Tablescape
            </h1>
            <p className="mt-4 max-w-xl font-serif text-lg leading-relaxed text-[#FCF2E1]/85">
              Drag and drop cookies, brownies, chicken tikka rolls, and Kashmiri
              chai straight onto your custom spread tray—then send your itemized
              order directly to{" "}
              <span className="text-[#B5C8E6]">{branch.instagramHandle}</span>{" "}
              on Instagram.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#FCF2E1]/15 bg-[#320E13]/90 p-4">
                <h2 className="font-display text-lg text-[#B5C8E6]">
                  Weddings &amp; Dawats
                </h2>
                <p className="mt-1 font-serif text-sm text-[#FCF2E1]/75">
                  Tiered brass risers, cakesicles, stuffed cookies, chicken tikka
                  rolls, and floral tablescapes.
                </p>
              </div>
              <div className="rounded-2xl border border-[#FCF2E1]/15 bg-[#320E13]/90 p-4">
                <h2 className="font-display text-lg text-[#B5C8E6]">
                  Corporate &amp; Breakrooms
                </h2>
                <p className="mt-1 font-serif text-sm text-[#FCF2E1]/75">
                  Individually boxed halal cookies, pastry trays, custom client
                  gifting, and live chai bars.
                </p>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md lg:col-span-5">
            <JharokhaFrame>
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/images/editorial/grazing-tables.png"
                  alt="Honey & Salt styled grazing tablescape"
                  fill
                  className="object-cover"
                />
              </div>
            </JharokhaFrame>
          </div>
        </div>
      </section>

      <KashikariDivider tone="light" />

      {/* INTERACTIVE DRAG-AND-DROP CUSTOM CATERING MENU BUILDER */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-sans text-xs font-semibold text-[#C49A45]">
                Interactive Menu Builder · {branch.name}
              </span>
              <h2 className="mt-1 font-display text-3xl text-[#FCF2E1] sm:text-4xl">
                Drag &amp; Drop Items Into Your Catering Spread
              </h2>
              <p className="mt-2 font-serif text-sm text-[#FCF2E1]/80">
                Drag any dish card into your tray on the right (or tap{" "}
                <strong className="text-[#B5C8E6]">+ Add</strong> on mobile).
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["lahore", "dubai", "houston"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => handleCitySwitch(c)}
                  className={`rounded-full px-4 py-1.5 font-sans text-xs font-semibold transition ${
                    city === c
                      ? "bg-[#B5C8E6] text-[#47161C]"
                      : "border border-[#FCF2E1]/25 text-[#FCF2E1]/85 hover:border-[#C49A45]"
                  }`}
                >
                  {BRANCHES[c].shortName} ({BRANCHES[c].currency})
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Left: Draggable Menu Palette */}
            <div className="lg:col-span-7">
              <div className="mb-4 flex flex-wrap gap-2">
                {MENU_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setPaletteCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 font-sans text-xs font-medium transition ${
                      paletteCategory === cat
                        ? "bg-[#FCF2E1] text-[#47161C]"
                        : "border border-[#FCF2E1]/20 text-[#FCF2E1]/80 hover:border-[#C49A45]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {paletteItems.map((item) => (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, item.id)}
                    className="group flex cursor-grab items-center gap-3 rounded-2xl border border-[#FCF2E1]/15 bg-[#320E13] p-3 transition hover:border-[#C49A45] active:cursor-grabbing"
                  >
                    <GripVertical className="h-4 w-4 shrink-0 text-[#9F8B92] group-hover:text-[#C49A45]" />
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#FCF2E1]/15">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-sm text-[#FCF2E1]">
                        {item.name}
                      </p>
                      <p className="font-sans text-[11px] text-[#B5C8E6]">
                        {item.prices[city] ?? "Custom quote"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addMenuItemToTray(item)}
                      className="shrink-0 rounded-full bg-[#B5C8E6] px-3 py-1.5 font-sans text-[11px] font-semibold text-[#47161C] hover:bg-[#C8D7EE]"
                    >
                      + Add
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Drop Zone Custom Catering Tray */}
            <div className="lg:col-span-5">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragOver(true);
                }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={handleDrop}
                className={`sticky top-28 rounded-3xl border-2 border-dashed p-6 transition ${
                  isDragOver
                    ? "border-[#B5C8E6] bg-[#320E13] shadow-2xl"
                    : "border-[#C49A45]/55 bg-[#320E13]/85"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-2xl text-[#FCF2E1]">
                      Your Custom Catering Tray
                    </h3>
                    <p className="font-sans text-xs text-[#B5C8E6]">
                      Drop menu items here · {trayItems.length} item
                      {trayItems.length === 1 ? "" : "s"} selected
                    </p>
                  </div>
                  {trayItems.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setTrayItems([])}
                      className="font-sans text-xs text-[#9F8B92] hover:text-[#FCF2E1]"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {trayItems.length === 0 ? (
                  <div className="mt-6 rounded-2xl border border-[#FCF2E1]/15 bg-[#47161C]/60 p-8 text-center">
                    <p className="font-serif text-sm text-[#FCF2E1]/80">
                      Drag cookies, brownies, chicken tikka rolls, or Kashmiri
                      chai here to assemble your bespoke spread.
                    </p>
                  </div>
                ) : (
                  <ul className="mt-5 max-h-80 space-y-3 overflow-y-auto pr-1">
                    {trayItems.map(({ item, trays }) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[#FCF2E1]/15 bg-[#47161C] p-3"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-sm text-[#FCF2E1]">
                            {item.name}
                          </p>
                          <p className="font-sans text-[11px] text-[#B5C8E6]">
                            {item.prices[city] ?? "Custom quote"}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateTrays(item.id, -1)}
                            className="rounded-full border border-[#FCF2E1]/25 p-1 hover:bg-[#320E13]"
                            aria-label={`Remove one ${item.name}`}
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center font-sans text-xs font-semibold">
                            {trays}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateTrays(item.id, 1)}
                            className="rounded-full border border-[#FCF2E1]/25 p-1 hover:bg-[#320E13]"
                            aria-label={`Add one ${item.name}`}
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeTrayItem(item.id)}
                            className="ml-1 text-[#9F8B92] hover:text-[#FCF2E1]"
                            aria-label={`Delete ${item.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-5 border-t border-[#FCF2E1]/15 pt-4">
                  <a
                    href="#catering-form"
                    className="inline-flex w-full items-center justify-center rounded-full bg-[#B5C8E6] px-5 py-2.5 font-sans text-xs font-semibold text-[#47161C] hover:bg-[#C8D7EE]"
                  >
                    Continue to Event Details &amp; Send Order
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Details Form + Order Preview / Instagram DM & Call Flow */}
      <section
        id="catering-form"
        className="bg-[#FCF2E1] px-6 py-20 text-[#47161C]"
      >
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#47161C]/15 bg-[#B5C8E6] p-8 shadow-xl sm:p-12">
          <div className="flex items-center gap-2 font-sans text-xs font-semibold text-[#47161C]/75">
            <Sparkles className="h-4 w-4 text-[#47161C]" />
            <span>Bespoke Event Concierge · {branch.name}</span>
          </div>
          <h2 className="mt-2 font-display text-3xl text-[#47161C]">
            Finalize &amp; Send Your Catering Order
          </h2>

          {submitted ? (
            <div className="mt-8 rounded-2xl bg-[#FCF2E1] p-6 text-[#47161C]">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#47161C] px-3.5 py-1 font-sans text-xs font-semibold text-[#FCF2E1]">
                <Check className="h-3.5 w-3.5 text-[#B5C8E6]" />
                Order Ready for {branch.name}
              </div>

              <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-[#47161C]/15 bg-[#E9DAD7]/55 p-4 font-sans text-xs leading-relaxed text-[#47161C]">
                {inquiryText}
              </pre>

              {copied && (
                <p className="mt-3 rounded-xl bg-[#47161C]/10 px-3 py-2 font-sans text-xs font-semibold text-[#47161C]">
                  Order &amp; website link copied — paste and send in{" "}
                  {branch.instagramHandle} Instagram DM!
                </p>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={branch.instagramDmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={copyInquiry}
                  className="inline-flex items-center gap-2 rounded-full bg-[#47161C] px-6 py-3 font-sans text-xs font-semibold text-[#FCF2E1] hover:bg-[#320E13]"
                >
                  <InstagramIcon className="h-4 w-4" />
                  Chat &amp; Send Order on Instagram ({branch.instagramHandle})
                </a>
                {branch.phoneHref ? (
                  <a
                    href={branch.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full border border-[#47161C]/35 bg-white px-5 py-3 font-sans text-xs font-semibold text-[#47161C]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call {branch.phoneDisplay}
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#47161C]/20 bg-white/70 px-4 py-3 font-sans text-[11px] text-[#47161C]/80">
                    <Phone className="h-3.5 w-3.5" />
                    Include your phone above for a direct callback
                  </span>
                )}
                <button
                  type="button"
                  onClick={copyInquiry}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#47161C]/30 px-5 py-3 font-sans text-xs font-semibold text-[#47161C]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {copied ? "Copied" : "Copy Order"}
                </button>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-full border border-[#47161C]/30 px-5 py-3 font-sans text-xs font-semibold text-[#47161C]"
                >
                  Edit Order
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="catering-name"
                    className="block font-sans text-xs font-semibold text-[#47161C]"
                  >
                    Your Name
                  </label>
                  <input
                    id="catering-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1.5 w-full rounded-xl border border-[#47161C]/20 bg-[#FCF2E1] px-4 py-2.5 font-sans text-sm text-[#47161C] focus:border-[#47161C] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="catering-phone"
                    className="block font-sans text-xs font-semibold text-[#47161C]"
                  >
                    Phone Number (Optional Callback)
                  </label>
                  <input
                    id="catering-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 / +971 / +1 ..."
                    className="mt-1.5 w-full rounded-xl border border-[#47161C]/20 bg-[#FCF2E1] px-4 py-2.5 font-sans text-sm text-[#47161C] focus:border-[#47161C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="catering-date"
                    className="block font-sans text-xs font-semibold text-[#47161C]"
                  >
                    Event Date
                  </label>
                  <input
                    id="catering-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#47161C]/20 bg-[#FCF2E1] px-4 py-2.5 font-sans text-sm text-[#47161C] focus:border-[#47161C] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="catering-type"
                    className="block font-sans text-xs font-semibold text-[#47161C]"
                  >
                    Occasion
                  </label>
                  <select
                    id="catering-type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#47161C]/20 bg-[#FCF2E1] px-3 py-2.5 font-sans text-sm text-[#47161C] focus:border-[#47161C] focus:outline-none"
                  >
                    {EVENT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="catering-guests"
                    className="block font-sans text-xs font-semibold text-[#47161C]"
                  >
                    Guest Count
                  </label>
                  <select
                    id="catering-guests"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#47161C]/20 bg-[#FCF2E1] px-3 py-2.5 font-sans text-sm text-[#47161C] focus:border-[#47161C] focus:outline-none"
                  >
                    <option value="20–40 guests">20–40 guests</option>
                    <option value="40–60 guests">40–60 guests</option>
                    <option value="60–120 guests">60–120 guests</option>
                    <option value="120+ guests">120+ guests</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="catering-budget"
                  className="block font-sans text-xs font-semibold text-[#47161C]"
                >
                  Budget Tier ({branch.currency})
                </label>
                <select
                  id="catering-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#47161C]/20 bg-[#FCF2E1] px-4 py-2.5 font-sans text-sm text-[#47161C] focus:border-[#47161C] focus:outline-none"
                >
                  {BUDGET_TIERS[city].map((tier) => (
                    <option key={tier} value={tier}>
                      {tier}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="catering-notes"
                  className="block font-sans text-xs font-semibold text-[#47161C]"
                >
                  Styling, Dietary or Custom Branding Notes
                </label>
                <textarea
                  id="catering-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="E.g., Brass dawat risers, custom company stickers, gluten-free banana bread..."
                  className="mt-1.5 w-full rounded-xl border border-[#47161C]/20 bg-[#FCF2E1] px-4 py-2.5 font-sans text-sm text-[#47161C] focus:border-[#47161C] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#47161C] px-6 py-3.5 font-sans text-sm font-semibold text-[#FCF2E1] transition hover:bg-[#320E13]"
              >
                Preview Custom Order &amp; Send to {branch.instagramHandle}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
