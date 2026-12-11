export interface BlogPost {
  slug: string;
  title: string;
  category:
    | "Lahori Heritage"
    | "Clean Baking"
    | "Tablescaping & Events"
    | "Three-City Stories";
  publishedAt: string;
  readTime: string;
  excerpt: string;
  coverImage: string;
  cityTag: string;
  featuredBoxId: string;
  featuredBoxLabel: string;
  content: string[];
  pullQuote: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "from-lahores-kitchens-to-dubai-and-houston",
    title: "From Lahore's Four-Sister Kitchen to Dubai & Houston Tables",
    category: "Three-City Stories",
    publishedAt: "December 2026",
    readTime: "4 min read",
    excerpt:
      "How home-style Lahori mehman-nawazi grew from late-night cookie trays in DHA to 100% halal grazing tables across three continents.",
    coverImage: "/images/editorial/about-baking.jpg",
    cityTag: "Lahore · Dubai · Houston",
    featuredBoxId: "salted-caramel-cookie",
    featuredBoxLabel: "Explore Salted Caramel & Signature Cookies",
    pullQuote:
      "In Lahore, hospitality is never measured in single portions—it is measured by whether the table stays warm long after dinner ends.",
    content: [
      "Honey & Salt began with a straightforward conviction shared inside family kitchens: desserts made for the people you love should never feel rushed, synthetic, or forgettable. In Lahore, four sisters turned their obsession with thick, molten-centered cookies, brownies, and celebratory dessert platters into a beloved neighborhood ritual stretching across DHA Phase 6, Phase 3, and Gulberg.",
      "Thousands of miles away in Greater Houston, that same longing for honest hospitality took shape as a mama-run, 100% halal micro-wholesale bakery—born out of frustration with coffee-run pastries filled with seed oils, artificial food dyes, and corn syrup.",
      "Today, whether a guest unboxes a Salted Caramel Cookie in DHA Phase 6, orders a corporate gifting spread in Dubai, or picks up warm Chicken Tikka Rolls and Kashmiri Chai in Houston, the thread remains identical: real butter, slow-caramelized sugar, Khewra-inspired sea-salt balance, and a table designed for gathering.",
    ],
  },
  {
    slug: "clean-baking-zero-seed-oils-halal-craft",
    title: "Clean Baking, Zero Compromise: Why We Skip Seed Oils & Synthetic Dyes",
    category: "Clean Baking",
    publishedAt: "November 2026",
    readTime: "5 min read",
    excerpt:
      "Inside our ingredient standard: 100% halal sourcing, zero added seed oils, no corn syrup, and custom gluten-free or keto-friendly bakes.",
    coverImage: "/images/menu/cookies-hero.jpg",
    cityTag: "Houston & Global Standard",
    featuredBoxId: "seasonal-cookie-drop-boxes",
    featuredBoxLabel: "Order Clean-Batch Cookie Drops",
    pullQuote:
      "Luxury is knowing every single ingredient in the dough—and trusting it enough to hand straight to your children and clients.",
    content: [
      "Walk into most commercial bakeries and the ingredient label tells a quiet story of shortcuts: industrial soybean and canola blends, high-fructose corn syrup for artificial chew, and synthetic dyes to fake vibrancy.",
      "Across our Houston micro-wholesale kitchen, we built every recipe from the opposite direction. Every batch is 100% halal and crafted strictly without added seed oils, artificial food dyes, or corn syrup.",
      "Instead, texture comes from patiently browned butter, Belgian-style chocolate chunks, stone-ground tahini, almond and flax blends, and pure honey. Even for guests needing gluten-free banana bread loaves, dairy-free berry chantilly cakes, or keto peanut butter bars, the standard stays unhurried and artisanal.",
    ],
  },
  {
    slug: "art-of-the-lahori-dawat-grazing-table",
    title: "The Art of the Lahori Dawat & Modern Luxury Grazing Table",
    category: "Tablescaping & Events",
    publishedAt: "November 2026",
    readTime: "4 min read",
    excerpt:
      "Blending Badshahi sandstone restraint with overflowing sweet-and-savory spreads for dholkis, corporate launches, and Eid gatherings.",
    coverImage: "/images/editorial/grazing-tables.png",
    cityTag: "Lahore DHA 6 & Dubai",
    featuredBoxId: "styled-grazing-tables-thaal",
    featuredBoxLabel: "Configure Your Grazing Table",
    pullQuote:
      "A great grazing table feels like an architectural courtyard—tiered heights, warm brass glow, and something memorable in every corner.",
    content: [
      "Lahori celebrations—whether an intimate dholki in DHA Phase 6 or an executive Eid reception in Dubai—revolve around generosity. Yet modern luxury favors editorial calm over visual clutter.",
      "When styling a Honey & Salt tablescape, we anchor warm cream linens and burgundy florals against tiered brass risers, ceramic platters, and intentional negative space. Gooey Lotus blondies, chocolate-dipped cakesicles, and bento bites sit alongside warm savory chicken tikka rolls so guests move effortlessly from savory to sweet.",
      "Pair the final hour of service with a live Kashmiri Chai station—steaming pink chai dusted with crushed green cardamom and pistachio—and an ordinary reception becomes an unforgettable dawat.",
    ],
  },
  {
    slug: "honey-khewra-salt-and-kashmiri-chai-pairings",
    title: "Honey, Flaky Salt & Kashmiri Chai: Why Contrast Defines Our Menu",
    category: "Lahori Heritage",
    publishedAt: "October 2026",
    readTime: "3 min read",
    excerpt:
      "From salted honey lattes to flaky sea salt over dark chocolate ganache, exploring the sweet-and-savory tension in our name.",
    coverImage: "/images/editorial/corporate-catering.png",
    cityTag: "Lahore · Dubai · Houston",
    featuredBoxId: "kashmiri-chai-salted-honey-latte",
    featuredBoxLabel: "Explore Chai & Beverage Service",
    pullQuote:
      "Sweetness alone tires the palate; a single pinch of mineral salt wakes up cocoa, caramel, and toasted nuts all at once.",
    content: [
      "Why 'Honey & Salt'? Because Pakistani culinary memory has always understood contrast—the interplay of floral wildflower sweetness with mineral saltiness from the ancient Khewra salt range.",
      "In our Salted Caramel Cookie, sea salt cuts through rich milk chocolate and browned butter so every bite feels crisp rather than cloying. In our Kashmiri Chai service, subtle saltiness deepens the roasted green tea leaves before cream, rosewater notes, and honeyed pastries take the stage.",
      "That single philosophy shapes both our individual six-packs and our largest corporate breakroom drops.",
    ],
  },
];
