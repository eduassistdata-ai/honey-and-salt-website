"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check, Sparkles, Copy } from "lucide-react";
import { BRANCHES, CityId } from "@/data/brand";
import { useCityOrder } from "@/context/CityOrderContext";
import {
  InstagramIcon,
  JharokhaFrame,
  KashikariDivider,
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

export default function CateringPage() {
  const { city, setCity, branch } = useCityOrder();
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [guestCount, setGuestCount] = useState("40–60 guests");
  const [budget, setBudget] = useState(BUDGET_TIERS[city][0]);
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCitySwitch = (nextCity: CityId) => {
    setCity(nextCity);
    setBudget(BUDGET_TIERS[nextCity][0]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inquiryText = `Assalam o Alaikum Honey & Salt (${branch.name}),\n\nCatering Inquiry:\n• Name: ${
    name || "Guest"
  }\n• Occasion: ${eventType}\n• Guests: ${guestCount}\n• Date: ${
    date || "Flexible"
  }\n• Tier: ${budget}\n• Notes: ${notes || "None"}`;

  const copyInquiry = async () => {
    try {
      await navigator.clipboard.writeText(inquiryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 4000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[#47161C] text-[#FCF2E1]">
      {/* Hero */}
      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-display text-4xl leading-tight text-[#FCF2E1] sm:text-5xl">
              Tablescaping, Grazing Tables &amp; Corporate Gifting
            </h1>
            <p className="mt-4 max-w-xl font-serif text-lg leading-relaxed text-[#FCF2E1]/85">
              Architectural sweet-and-savory grazing spreads, custom sticker or
              handwritten corporate gifting, recurring office drops, and live
              Kashmiri chai service—styled with Lahori warmth across Lahore DHA
              6, Dubai, and Houston.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#FCF2E1]/15 bg-[#320E13] p-4">
                <h2 className="font-display text-lg text-[#B5C8E6]">
                  Weddings &amp; Dawats
                </h2>
                <p className="mt-1 font-serif text-sm text-[#FCF2E1]/75">
                  Tiered brass risers, cakesicles, stuffed cookies, chicken tikka
                  rolls, and floral tablescapes.
                </p>
              </div>
              <div className="rounded-2xl border border-[#FCF2E1]/15 bg-[#320E13] p-4">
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

      {/* Interactive Configurator */}
      <section className="bg-[#FCF2E1] px-6 py-20 text-[#47161C]">
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#47161C]/15 bg-[#B5C8E6] p-8 shadow-xl sm:p-12">
          <div className="flex items-center gap-2 font-sans text-xs font-semibold text-[#47161C]/75">
            <Sparkles className="h-4 w-4 text-[#47161C]" />
            <span>Bespoke Event Concierge</span>
          </div>
          <h2 className="mt-2 font-display text-3xl text-[#47161C]">
            Plan Your Spread
          </h2>

          {submitted ? (
            <div className="mt-8 rounded-2xl bg-[#FCF2E1] p-6 text-[#47161C]">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#47161C] px-3.5 py-1 font-sans text-xs font-semibold text-[#FCF2E1]">
                <Check className="h-3.5 w-3.5 text-[#B5C8E6]" />
                Inquiry Prepared for {branch.name}
              </div>
              <p className="mt-4 font-serif text-base">
                Thank you{name ? `, ${name}` : ""}. Your event details for{" "}
                <strong>{eventType}</strong> ({guestCount}) are ready. Click
                below to copy your inquiry and send it straight to{" "}
                <strong>{branch.instagramHandle}</strong> on Instagram.
              </p>
              {copied && (
                <p className="mt-3 rounded-xl bg-[#47161C]/10 px-3 py-2 font-sans text-xs font-semibold text-[#47161C]">
                  Inquiry copied — paste and send in Instagram DM!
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
                  Send via Instagram ({branch.instagramHandle})
                </a>
                <button
                  type="button"
                  onClick={copyInquiry}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#47161C]/30 px-5 py-3 font-sans text-xs font-semibold text-[#47161C]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {copied ? "Copied" : "Copy Text"}
                </button>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-full border border-[#47161C]/30 px-5 py-3 font-sans text-xs font-semibold text-[#47161C]"
                >
                  Edit Details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label className="block font-sans text-xs font-semibold text-[#47161C]">
                  Select City Kitchen
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(["lahore", "dubai", "houston"] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => handleCitySwitch(c)}
                      className={`rounded-full px-4 py-2 font-sans text-xs font-semibold transition ${
                        city === c
                          ? "bg-[#47161C] text-[#FCF2E1]"
                          : "bg-[#FCF2E1]/75 text-[#47161C] hover:bg-[#FCF2E1]"
                      }`}
                    >
                      {BRANCHES[c].name}
                    </button>
                  ))}
                </div>
              </div>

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
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="catering-type"
                    className="block font-sans text-xs font-semibold text-[#47161C]"
                  >
                    Experience Type
                  </label>
                  <select
                    id="catering-type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#47161C]/20 bg-[#FCF2E1] px-4 py-2.5 font-sans text-sm text-[#47161C] focus:border-[#47161C] focus:outline-none"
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
                    Estimated Guests / Boxes
                  </label>
                  <select
                    id="catering-guests"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#47161C]/20 bg-[#FCF2E1] px-4 py-2.5 font-sans text-sm text-[#47161C] focus:border-[#47161C] focus:outline-none"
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
                  Flavor Preferences, Dietary Needs or Branding Notes
                </label>
                <textarea
                  id="catering-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="E.g., Salted caramel cookies, chicken tikka rolls, Kashmiri chai bar, gluten-free banana bread..."
                  className="mt-1.5 w-full rounded-xl border border-[#47161C]/20 bg-[#FCF2E1] px-4 py-2.5 font-sans text-sm text-[#47161C] focus:border-[#47161C] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#47161C] px-6 py-3.5 font-sans text-sm font-semibold text-[#FCF2E1] transition hover:bg-[#320E13]"
              >
                Prepare {branch.shortName} Catering Inquiry
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
