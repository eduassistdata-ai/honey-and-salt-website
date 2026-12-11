import React from "react";

/** Subtle Mughal-inspired hairline divider honoring Wazir Khan & Shalamar craft */
export function KashikariDivider({
  tone = "light",
}: {
  tone?: "light" | "dark";
}) {
  const lineColor =
    tone === "light" ? "rgba(252, 242, 225, 0.22)" : "rgba(71, 22, 28, 0.2)";
  const brassColor = "#C49A45";

  return (
    <div
      className="mx-auto flex w-full max-w-4xl items-center justify-center gap-4 px-6 py-2"
      aria-hidden="true"
    >
      <div className="h-px flex-1" style={{ backgroundColor: lineColor }} />
      <svg
        width="44"
        height="20"
        viewBox="0 0 44 20"
        fill="none"
        className="shrink-0 opacity-85"
      >
        <path
          d="M22 2L28 10L22 18L16 10L22 2Z"
          stroke={brassColor}
          strokeWidth="1.2"
        />
        <circle cx="9" cy="10" r="1.5" fill={brassColor} />
        <circle cx="35" cy="10" r="1.5" fill={brassColor} />
        <path d="M12 10H15M29 10H32" stroke={brassColor} strokeWidth="1" />
      </svg>
      <div className="h-px flex-1" style={{ backgroundColor: lineColor }} />
    </div>
  );
}

/** Crisp inline Instagram glyph (lucide-react v1+ omits brand icons) */
export function InstagramIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

/** Refined Jharokha pointed arch frame for hero & signature photography */
export function JharokhaFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <div
        className="pointer-events-none absolute -inset-2.5 rounded-t-full rounded-b-2xl border border-[#C49A45]/45"
        aria-hidden="true"
      />
      <div className="relative overflow-hidden rounded-t-full rounded-b-xl border border-[#FCF2E1]/25 bg-[#320E13] shadow-2xl">
        {children}
      </div>
    </div>
  );
}
