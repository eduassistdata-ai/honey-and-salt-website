"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Plus, Minus, Trash2, Check, Copy, Phone } from "lucide-react";
import { BRAND } from "@/data/brand";
import { useCityOrder } from "@/context/CityOrderContext";
import { InstagramIcon } from "@/components/CulturalMotifs";

export function BoxDrawer() {
  const {
    city,
    branch,
    boxItems,
    isDrawerOpen,
    setIsDrawerOpen,
    updateQuantity,
    removeFromBox,
    clearBox,
  } = useCityOrder();
  const [copied, setCopied] = useState(false);

  if (!isDrawerOpen) return null;

  const summaryLines = boxItems
    .map(
      (entry) =>
        `• ${entry.quantity}x ${entry.item.name} (${
          entry.item.prices[city] ?? "Custom quote"
        })`
    )
    .join("\n");

  const cityWebsiteUrl = `${BRAND.siteUrl}${branch.sitePath}`;

  const orderMessage = `Assalam o Alaikum Honey & Salt (${branch.name}),\n\nI would like to order:\n${summaryLines}\n\nWebsite: ${cityWebsiteUrl}\nPlease confirm availability and delivery/pickup details.`;

  const copyOrderSummary = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 4500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Your Curated Box"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#C49A45]/30 bg-[#47161C] text-[#FCF2E1] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#FCF2E1]/15 px-6 py-5">
          <div>
            <h2 className="font-display text-2xl text-[#FCF2E1]">
              Your Curated Box
            </h2>
            <p className="font-sans text-xs text-[#B5C8E6]">
              Active kitchen: {branch.name}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsDrawerOpen(false)}
            className="rounded-full border border-[#FCF2E1]/20 p-2 text-[#FCF2E1] hover:bg-[#FCF2E1]/10"
            aria-label="Close box drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {boxItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-xl text-[#FCF2E1]">
                Your box is empty
              </p>
              <p className="mt-2 max-w-xs font-serif text-sm text-[#FCF2E1]/75">
                Add stuffed cookies, brownies, chicken tikka rolls, or grazing
                platters from the menu to prepare your {branch.shortName} order.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {boxItems.map(({ item, quantity }) => (
                <li
                  key={item.id}
                  className="flex gap-4 rounded-xl border border-[#FCF2E1]/15 bg-[#320E13] p-3"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-[#C49A45]/30">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base text-[#FCF2E1]">
                          {item.name}
                        </h3>
                        <p className="font-sans text-xs text-[#B5C8E6]">
                          {item.prices[city] ?? "Custom City Quote"}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromBox(item.id)}
                        className="text-[#FCF2E1]/50 hover:text-[#FCF2E1]"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        className="rounded-full border border-[#FCF2E1]/25 p-1 hover:bg-[#FCF2E1]/10"
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-sans text-sm font-semibold">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        className="rounded-full border border-[#FCF2E1]/25 p-1 hover:bg-[#FCF2E1]/10"
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {boxItems.length > 0 && (
          <div className="border-t border-[#FCF2E1]/15 bg-[#320E13] px-6 py-5">
            <p className="mb-3 font-sans text-xs text-[#FCF2E1]/75">
              Orders go straight to{" "}
              <span className="font-semibold text-[#B5C8E6]">
                {branch.instagramHandle}
              </span>{" "}
              with your itemized box &amp; website link ({cityWebsiteUrl})
              copied automatically.
            </p>
            {copied && (
              <div className="mb-3 flex items-center gap-2 rounded-xl border border-[#C49A45]/40 bg-[#47161C] px-3 py-2 font-sans text-xs text-[#FCF2E1]">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#B5C8E6]" />
                <span>
                  Order &amp; website link copied — paste in{" "}
                  {branch.instagramHandle} DM!
                </span>
              </div>
            )}
            <div className="flex flex-col gap-2.5">
              <a
                href={branch.instagramDmUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={copyOrderSummary}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#B5C8E6] px-6 py-3 font-sans text-sm font-semibold text-[#47161C] transition hover:bg-[#C8D7EE]"
              >
                <InstagramIcon className="h-4 w-4" />
                Send Order to {branch.instagramHandle}
              </a>
              {branch.phoneHref ? (
                <a
                  href={branch.phoneHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C49A45]/50 py-2 font-sans text-xs font-semibold text-[#FCF2E1] hover:bg-[#47161C]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C49A45]" />
                  Call {branch.phoneDisplay}
                </a>
              ) : (
                <p className="text-center font-sans text-[11px] text-[#9F8B92]">
                  Need a phone call? Mention your number in Instagram DM for an
                  immediate callback.
                </p>
              )}
              <button
                type="button"
                onClick={copyOrderSummary}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#FCF2E1]/20 py-2 font-sans text-xs text-[#FCF2E1]/85 hover:bg-[#FCF2E1]/10"
              >
                <Copy className="h-3.5 w-3.5" />
                {copied ? "Copied Order + Website Link" : "Copy Order Summary"}
              </button>
              <button
                type="button"
                onClick={clearBox}
                className="w-full py-1 font-sans text-xs text-[#FCF2E1]/70 hover:text-[#FCF2E1]"
              >
                Clear Box
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
