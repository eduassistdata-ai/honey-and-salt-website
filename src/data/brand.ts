export type CityId = "lahore" | "dubai" | "houston";

export interface CityBranch {
  id: CityId;
  name: string;
  shortName: string;
  country: string;
  sitePath: `/${CityId}`;
  currency: "PKR" | "AED" | "USD";
  currencySymbol: string;
  tagline: string;
  heroTitle: string;
  heroDescription: string;
  addressLabel: string;
  neighborhoods: string;
  hours: string;
  orderingMode: string;
  orderActionLabel: string;
  instagramDmUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  /** Populate only with a verified public business phone number */
  phoneDisplay?: string;
  phoneHref?: string;
  statusNote: string;
  seoTitle: string;
  seoDescription: string;
  geoAreas: string[];
  highlights: string[];
}

export const BRAND = {
  name: "Honey & Salt",
  siteUrl: "https://honeyandsalt.vercel.app",
  urduSeal: "شہد اور نمک",
  urduHospitality: "میزبانی",
  tagline: "Small-batch, clean & halal cookies. Catering and tablescapes to match.",
  culturalSubline:
    "Rooted in Lahori hospitality, crafted in small batches across Lahore DHA Phase 6, Dubai, and Houston.",
  logoPath: "/images/brand/honey-salt-logo.png",
  clochePath: "/images/brand/cloche-server.png",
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
    sitePath: "/lahore",
    currency: "PKR",
    currencySymbol: "Rs.",
    tagline: "Founded by four sisters · Chunky stuffed cookies, brownies & dawat platters",
    heroTitle: "Lahore's Art of Molten Cookies & Dawat Tablescapes",
    heroDescription:
      "Handcrafted in small batches for DHA Phase 6, Phase 3 Y-Block, Gulberg, and Cantt—pairing thick stuffed cookies, Lotus blondies, and Kashmiri chai with timeless Lahori mehman-nawazi.",
    addressLabel: "DHA Phase 6 (Flagship Hub) & Citywide Pre-Orders",
    neighborhoods: "DHA Phase 6, Phase 3 Y-Block, Phase 5, Gulberg II & Cantt",
    hours: "Pre-orders 2–3 days prior · Daily curated drops",
    orderingMode: "Direct Order via Instagram DM (@honeyandsaltofficial)",
    orderActionLabel: "Order via Instagram DM",
    instagramDmUrl: "https://ig.me/m/honeyandsaltofficial",
    instagramHandle: "@honeyandsaltofficial",
    instagramUrl: "https://www.instagram.com/honeyandsaltofficial/",
    statusNote: "Featured in The Express Tribune & Visit Lahore",
    seoTitle: "Honey & Salt Lahore (DHA Phase 6) | Stuffed Cookies, Brownies & Dawat Catering",
    seoDescription:
      "Order thick salted caramel & Lotus stuffed cookies, magic layered brownies, bento bites, and luxury dawat grazing platters in DHA Phase 6, Lahore via @honeyandsaltofficial.",
    geoAreas: [
      "DHA Phase 6 Lahore",
      "DHA Phase 5 Lahore",
      "DHA Phase 3 Y-Block",
      "Gulberg II & III",
      "Lahore Cantt",
      "Model Town",
    ],
    highlights: [
      "Salted Caramel & Double Chocolate Lotus Stuffed Cookies (PKR)",
      "Magic Layered Brownies, Lotus Nutella Blondies & Bento Bites",
      "Custom Geode Cakes, Cakesicles & Dholki / High-Tea Grazing Platters",
    ],
  },
  dubai: {
    id: "dubai",
    name: "Dubai",
    shortName: "Dubai",
    country: "United Arab Emirates",
    sitePath: "/dubai",
    currency: "AED",
    currencySymbol: "AED",
    tagline: "Luxury dessert hampers, majlis grazing tables & small-batch drops",
    heroTitle: "Lahori Heritage Meets Dubai Luxury Gifting & Majlis Tables",
    heroDescription:
      "Bespoke 100% halal cookie drops, Ramadan & Eid luxury hampers, corporate DIFC gift boxes, and styled grazing tablescapes crafted for Dubai hosts.",
    addressLabel: "Dubai Kitchen & Events Concierge (Downtown, Jumeirah & DIFC)",
    neighborhoods: "Downtown Dubai, Jumeirah, DIFC, Business Bay & Palm Events",
    hours: "Custom catering & curated seasonal drops",
    orderingMode: "Instagram DM Concierge & Event Tablescaping",
    orderActionLabel: "Order via Instagram DM",
    instagramDmUrl: "https://ig.me/m/honeyandsaltofficial",
    instagramHandle: "@honeyandsaltofficial",
    instagramUrl: "https://www.instagram.com/honeyandsaltofficial/",
    statusNote: "Private events, corporate gifting & Ramadan/Eid collections",
    seoTitle: "Honey & Salt Dubai | Luxury Halal Cookies, Majlis Grazing & Corporate Gifting",
    seoDescription:
      "Curated halal gourmet cookies, luxury Eid & corporate gift boxes, live Kashmiri chai bars, and bespoke grazing tables across Downtown Dubai, Jumeirah, and DIFC.",
    geoAreas: [
      "Downtown Dubai",
      "DIFC",
      "Jumeirah",
      "Business Bay",
      "Dubai Marina",
      "Palm Jumeirah",
    ],
    highlights: [
      "Majlis & Dawat Luxury Dessert Grazing Tables (AED)",
      "Bespoke Corporate, Ramadan & Eid Gifting Boxes",
      "Live Kashmiri Chai & Artisanal Cookie Pairings",
    ],
  },
  houston: {
    id: "houston",
    name: "Houston",
    shortName: "Houston",
    country: "United States",
    sitePath: "/houston",
    currency: "USD",
    currencySymbol: "$",
    tagline: "100% Halal · Zero seed oils, artificial food dyes, or corn syrup",
    heroTitle: "100% Halal, Clean-Ingredient Bakes & Grazing Tables in Houston",
    heroDescription:
      "Mama-run micro-wholesale bakery serving Katy, Richmond, and Greater Houston—crafted strictly without seed oils, artificial food dyes, or corn syrup, alongside chicken tikka rolls and Kashmiri chai.",
    addressLabel: "Greater Houston, Katy & Richmond Micro-Wholesale Bakery",
    neighborhoods: "Katy, Richmond, Harvest Green, Sugar Land & Downtown Houston",
    hours: "Scheduled local pickup drops & weekday corporate catering",
    orderingMode: "Instagram DM, Local Drops & Corporate Catering",
    orderActionLabel: "Order via Instagram DM",
    instagramDmUrl: "https://ig.me/m/honeyandsalthouston",
    instagramHandle: "@honeyandsalthouston",
    instagramUrl: "https://www.instagram.com/honeyandsalthouston/",
    statusNote: "Mama-run clean-label halal bakery · Partnered with local coffee labs",
    seoTitle: "Honey & Salt Houston | 100% Halal Seed-Oil-Free Cookies, Chai & Catering",
    seoDescription:
      "Small-batch 100% halal cookies, brownies, chicken tikka rolls, Kashmiri chai, corporate office treats, and styled wedding grazing tables in Houston, Katy, and Richmond TX.",
    geoAreas: [
      "Houston TX",
      "Katy TX",
      "Richmond TX",
      "Sugar Land TX",
      "Harvest Green",
      "Downtown Houston",
    ],
    highlights: [
      "Small-Batch Halal Cookies, Brownies & Keto Tahini Bakes (USD)",
      "Chicken Tikka Rolls & Authentic Kashmiri Chai Stations",
      "Styled Wedding Grazing Tables & Recurring Office Breakroom Boxes",
    ],
  },
};
