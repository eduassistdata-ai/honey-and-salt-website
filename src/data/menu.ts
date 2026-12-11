import { CityId } from "./brand";

export type MenuCategory =
  | "All"
  | "Cookies & Drops"
  | "Brownies & Cakes"
  | "Savory & Breakfast"
  | "Chai & Beverages"
  | "Grazing & Gifting";

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, "All">;
  description: string;
  image: string;
  cities: CityId[];
  prices: Partial<Record<CityId, string>>;
  badges: string[];
  featured?: boolean;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  "All",
  "Cookies & Drops",
  "Brownies & Cakes",
  "Savory & Breakfast",
  "Chai & Beverages",
  "Grazing & Gifting",
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "salted-caramel-cookie",
    name: "Salted Caramel Stuffed Cookie",
    category: "Cookies & Drops",
    description:
      "Thick, soft-baked milk chocolate chunk cookie filled and finished with slow-cooked caramel and flaky sea salt.",
    image: "/images/menu/cookies-hero.jpg",
    cities: ["lahore", "dubai", "houston"],
    prices: {
      lahore: "Rs. 470",
      dubai: "AED 24 (Est.)",
      houston: "$8",
    },
    badges: ["100% Halal", "Signature Bake", "No Seed Oils"],
    featured: true,
  },
  {
    id: "double-choc-lotus-cookie",
    name: "Double Chocolate Lotus Cookie",
    category: "Cookies & Drops",
    description:
      "Rich dark-cocoa cookie dough stuffed with spiced Biscoff caramel core and crowned with crisp cookie crumble.",
    image: "/images/menu/cookie-shaam-6.png",
    cities: ["lahore", "dubai"],
    prices: {
      lahore: "Rs. 735",
      dubai: "AED 28 (Est.)",
    },
    badges: ["100% Halal", "Stuffed Core"],
    featured: true,
  },
  {
    id: "nutella-smores-cookie",
    name: "Nutella S'mores Cookie",
    category: "Cookies & Drops",
    description:
      "Warm hazelnut-chocolate center topped with toasted marshmallow and dark chocolate chunks.",
    image: "/images/menu/cookie-shaam-7.png",
    cities: ["lahore", "dubai"],
    prices: {
      lahore: "Custom Box / Drop",
      dubai: "AED 28 (Est.)",
    },
    badges: ["100% Halal", "Gooey Core"],
  },
  {
    id: "triple-choc-chunk-cookie",
    name: "Triple Chocolate Chunk Cookie",
    category: "Cookies & Drops",
    description:
      "Chewy double-cocoa dough folded with white, milk, and dark chocolate chunks for three-tier depth.",
    image: "/images/menu/pack-6.png",
    cities: ["lahore", "dubai", "houston"],
    prices: {
      lahore: "Pre-Order Box",
      dubai: "AED 24 (Est.)",
      houston: "$40 (6-Pack)",
    },
    badges: ["100% Halal", "Small-Batch"],
    featured: true,
  },
  {
    id: "seasonal-cookie-drop-boxes",
    name: "Curated Cookie Drop Boxes (3 / 6 / 12 Count)",
    category: "Cookies & Drops",
    description:
      "Seasonal and local pickup boxes crafted in small batches without seed oils, artificial food dyes, or corn syrup.",
    image: "/images/menu/drop-12ct.png",
    cities: ["houston", "dubai", "lahore"],
    prices: {
      houston: "$25 (3ct) · $50 (6ct) · $90 (12ct)",
      dubai: "AED 110 – 290 (Est.)",
      lahore: "Rs. 2,800 – 5,400 (Custom)",
    },
    badges: ["100% Halal", "Clean Ingredients", "Gift Ready"],
    featured: true,
  },
  {
    id: "keto-tahini-blueberry-flax",
    name: "Keto Tahini & Blueberry Flax Cookies",
    category: "Cookies & Drops",
    description:
      "Clean-ingredient wellness bakes made with stone-ground tahini, organic flax, and zero refined corn syrup.",
    image: "/images/menu/cookie-shaam-9.png",
    cities: ["houston"],
    prices: {
      houston: "Small-Batch / Wholesale",
    },
    badges: ["100% Halal", "Keto Option", "No Seed Oils"],
  },
  {
    id: "magic-layered-brownie",
    name: "Magic Layered Brownie & Stuffed Brownie",
    category: "Brownies & Cakes",
    description:
      "Fudgy dark chocolate brownie layered with toasted crunch and molten salted caramel ribbons.",
    image: "/images/menu/cookie-shaam-12.png",
    cities: ["lahore", "dubai", "houston"],
    prices: {
      lahore: "Rs. 670",
      dubai: "AED 26 (Est.)",
      houston: "Tray / Box Quote",
    },
    badges: ["100% Halal", "Signature Fudge"],
    featured: true,
  },
  {
    id: "lotus-nutella-blondie",
    name: "Lotus & Nutella Blondie",
    category: "Brownies & Cakes",
    description:
      "Brown-butter blondie marbled with caramelized Biscoff spread and velvety hazelnut chocolate.",
    image: "/images/menu/cookie-shaam-13.png",
    cities: ["lahore", "dubai"],
    prices: {
      lahore: "Rs. 760",
      dubai: "AED 28 (Est.)",
    },
    badges: ["100% Halal", "Brown Butter"],
  },
  {
    id: "bento-bites-bundt-geode",
    name: "Bento Bites, Bundt & Geode Celebration Cakes",
    category: "Brownies & Cakes",
    description:
      "Bite-sized cookie and brownie boxes, moist mini bundt cakes, cake buckets, cakesicles, and bespoke geode celebration cakes.",
    image: "/images/editorial/offer-badge.png",
    cities: ["lahore", "dubai"],
    prices: {
      lahore: "Rs. 990 – 1,320+",
      dubai: "Custom Quote",
    },
    badges: ["2–3 Days Pre-Order", "Custom Celebrations"],
  },
  {
    id: "cinnamon-buns-loaves-cheesecake",
    name: "Cinnamon Buns, Banana Bread & Berry Chantilly Cakes",
    category: "Brownies & Cakes",
    description:
      "Cream-cheese frosted cinnamon buns, regular & gluten-free banana bread loaves, apple cider loaves, and 7\"/9\" cheesecakes.",
    image: "/images/menu/bakes-5478.jpg",
    cities: ["houston"],
    prices: {
      houston: "Custom / Café Wholesale",
    },
    badges: ["GF / DF / SF Options", "No Dyes"],
  },
  {
    id: "chicken-tikka-rolls",
    name: "Halal Chicken Tikka Rolls & Savory Breakfast",
    category: "Savory & Breakfast",
    description:
      "Smoky Lahori-spiced chicken tikka wrapped in tender golden pastry—built for clean on-the-go mornings and office trays.",
    image: "/images/editorial/catering-7743.png",
    cities: ["houston", "dubai", "lahore"],
    prices: {
      houston: "Café Partner / Platters",
      dubai: "Event Tray Quote",
      lahore: "Custom Catering",
    },
    badges: ["100% Halal", "Savory Favorite"],
    featured: true,
  },
  {
    id: "kashmiri-chai-salted-honey-latte",
    name: "Kashmiri Chai Service & Salted Honey Latte",
    category: "Chai & Beverages",
    description:
      "Velvety rose-pink Kashmiri chai finished with crushed pistachios & cardamom, alongside our signature iced salted honey latte.",
    image: "/images/editorial/corporate-catering.png",
    cities: ["houston", "dubai", "lahore"],
    prices: {
      lahore: "Rs. 735 (Latte)",
      dubai: "Live Station / Quote",
      houston: "Live Chai Bar",
    },
    badges: ["Signature Beverage", "Live Event Station"],
    featured: true,
  },
  {
    id: "styled-grazing-tables-thaal",
    name: "Luxury Grazing Tables & Dawat Sweet Platters",
    category: "Grazing & Gifting",
    description:
      "Architectural tablescapes pairing cookies, cakesicles, savory rolls, cheeses, and brass-accented Lahori dawat styling.",
    image: "/images/editorial/grazing-tables.png",
    cities: ["lahore", "dubai", "houston"],
    prices: {
      lahore: "Custom Dawat Quote",
      dubai: "Custom Majlis Quote",
      houston: "$1,000 – $5,000+ Tiers",
    },
    badges: ["Weddings & Dholkis", "Corporate Launches"],
    featured: true,
  },
];
