export type CityId = "lahore" | "dubai" | "houston";

export interface CityBranch {
  id: CityId;
  name: string;
  shortName: string;
  country: string;
  currency: "PKR" | "AED" | "USD";
  currencySymbol: string;
  tagline: string;
  addressLabel: string;
  neighborhoods: string;
  hours: string;
  orderingMode: string;
  orderActionLabel: string;
  instagramDmUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  statusNote: string;
  highlights: string[];
}

export const BRAND = {
  name: "Honey & Salt",
  urduSeal: "شہد اور نمک",
  urduHospitality: "میزبانی",
  tagline: "Small-batch, clean & halal cookies. Catering and tablescapes to match.",
  culturalSubline:
    "Rooted in Lahori hospitality, crafted in small batches across Lahore DHA Phase 6, Dubai, and Houston.",
  logoPath: "/images/brand/honey-salt-logo.png",
  clochePath: "/images/brand/cloche-server.png",
  email: "hello@honeyandsalthospitality.com",
  partners: [
    { name: "Baked Lahore", city: "DHA Phase 6 & Phase 3" },
    { name: "Shaam Chai & Coffee", city: "Houston" },
    { name: "Copan Coffee Lab", city: "Houston" },
    { name: "Alef & Bean", city: "Houston" },
    { name: "Yemeni Coffee Co.", city: "Houston" },
  ],
  testimonials: [
    {
      quote:
        "I got a chicken tikka roll and Kashmiri chai tea from Honey and Salt at Copan Coffee Lab and it was delicious! I also got a couple cookies and a blueberry muffin that were wonderful. I wish I had gotten more!",
      author: "Penelope Haussler",
      location: "Houston",
    },
    {
      quote:
        "Their salted caramel and Lotus-stuffed cookies brought the warmth of an Androon dawat straight to our DHA Phase 6 evening gathering.",
      author: "Ayesha & Tariq M.",
      location: "Lahore, DHA Phase 6",
    },
    {
      quote:
        "Every corporate gift box felt custom-tailored—clean ingredients, 100% halal, and styled with genuine hospitality.",
      author: "Nadia K.",
      location: "Dubai & Houston",
    },
  ],
} as const;

export const BRANCHES: Record<CityId, CityBranch> = {
  lahore: {
    id: "lahore",
    name: "Lahore — DHA Phase 6",
    shortName: "Lahore",
    country: "Pakistan",
    currency: "PKR",
    currencySymbol: "Rs.",
    tagline: "Founded by four sisters · Chunky stuffed cookies, brownies & dawat platters",
    addressLabel: "DHA Phase 6 (incl. 10-A Baked Partner Hub) & Citywide Pre-Orders",
    neighborhoods: "DHA Phase 6, Phase 3 Y-Block, Gulberg II & Cantt",
    hours: "Pre-orders 2–3 days prior · Daily curated drops",
    orderingMode: "Direct Order via Instagram DM (@honeyandsaltofficial)",
    orderActionLabel: "Order via Instagram DM",
    instagramDmUrl: "https://ig.me/m/honeyandsaltofficial",
    instagramHandle: "@honeyandsaltofficial",
    instagramUrl: "https://www.instagram.com/honeyandsaltofficial/",
    statusNote: "Featured in The Express Tribune & Visit Lahore",
    highlights: [
      "Salted Caramel & Double Chocolate Lotus Stuffed Cookies",
      "Magic Layered Brownies & Lotus Nutella Blondies",
      "Custom Geode Cakes, Cakesicles & Sweet Grazing Platters",
    ],
  },
  dubai: {
    id: "dubai",
    name: "Dubai",
    shortName: "Dubai",
    country: "United Arab Emirates",
    currency: "AED",
    currencySymbol: "AED",
    tagline: "Luxury dessert hampers, majlis grazing tables & small-batch drops",
    addressLabel: "Dubai Kitchen & Events Concierge (Exact storefront address pending confirmation)",
    neighborhoods: "Downtown Dubai, Jumeirah, DIFC & Palm Events",
    hours: "Custom catering & curated seasonal drops",
    orderingMode: "Instagram DM Concierge & Event Tablescaping",
    orderActionLabel: "Order via Instagram DM",
    instagramDmUrl: "https://ig.me/m/honeyandsaltofficial",
    instagramHandle: "@honeyandsaltofficial",
    instagramUrl: "https://www.instagram.com/honeyandsaltofficial/",
    statusNote: "Private events, corporate gifting & Ramadan/Eid collections",
    highlights: [
      "Majlis & Dawat Luxury Dessert Grazing Tables",
      "Bespoke Corporate & Eid Gifting Boxes",
      "Live Kashmiri Chai & Artisanal Cookie Pairings",
    ],
  },
  houston: {
    id: "houston",
    name: "Houston",
    shortName: "Houston",
    country: "United States",
    currency: "USD",
    currencySymbol: "$",
    tagline: "100% Halal · Zero seed oils, artificial food dyes, or corn syrup",
    addressLabel: "Greater Houston, Katy & Richmond Micro-Wholesale Bakery",
    neighborhoods: "Katy, Richmond, Harvest Green & Downtown Houston Pop-Ups",
    hours: "Scheduled local pickup drops & weekday corporate catering",
    orderingMode: "Instagram DM, Local Drops & Corporate Catering",
    orderActionLabel: "Order via Instagram DM",
    instagramDmUrl: "https://ig.me/m/honeyandsalthouston",
    instagramHandle: "@honeyandsalthouston",
    instagramUrl: "https://www.instagram.com/honeyandsalthouston/",
    statusNote: "Mama-run clean-label halal bakery · Partnered with local coffee labs",
    highlights: [
      "Small-Batch Halal Cookies, Brownies & Keto Tahini Bakes",
      "Chicken Tikka Rolls & Authentic Kashmiri Chai Stations",
      "Styled Wedding Grazing Tables & Recurring Office Breakroom Boxes",
    ],
  },
};
