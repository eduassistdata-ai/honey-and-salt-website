import { CityId } from "./brand";

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  city: CityId;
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
  faqs: BlogFaq[];
}

export const BLOG_POSTS: BlogPost[] = [
  // === LAHORE (DHA PHASE 6) E-E-A-T BLOGS ===
  {
    slug: "from-lahores-kitchens-to-dubai-and-houston",
    title: "From Lahore's Four-Sister Kitchen to Dubai & Houston Tables",
    city: "lahore",
    category: "Three-City Stories",
    publishedAt: "December 2026",
    readTime: "4 min read",
    excerpt:
      "How home-style Lahori mehman-nawazi grew from late-night cookie trays in DHA Phase 6 to 100% halal grazing tables across three continents.",
    coverImage: "/images/editorial/about-baking.jpg",
    cityTag: "Lahore DHA Phase 6",
    featuredBoxId: "salted-caramel-cookie",
    featuredBoxLabel: "Order Lahore Signature Cookies",
    pullQuote:
      "In Lahore, hospitality is never measured in single portions—it is measured by whether the table stays warm long after dinner ends.",
    content: [
      "Honey & Salt began with a straightforward conviction shared inside family kitchens: desserts made for the people you love should never feel rushed, synthetic, or forgettable. In Lahore, four sisters turned their obsession with thick, molten-centered cookies, brownies, and celebratory dessert platters into a beloved neighborhood ritual stretching across DHA Phase 6, Phase 3 Y-Block, and Gulberg.",
      "Featured in The Express Tribune and Visit Lahore, our Lahore kitchen became synonymous with salted caramel cookies, Lotus-stuffed brownies, cakesicles, and custom geode cakes built for real gatherings rather than assembly-line display counters.",
      "Today, whether a guest unboxes a Salted Caramel Cookie in DHA Phase 6, orders a corporate gifting spread in Dubai, or picks up warm Chicken Tikka Rolls and Kashmiri Chai in Houston, the thread remains identical: real butter, slow-caramelized sugar, Khewra-inspired sea-salt balance, and a table designed for gathering.",
    ],
    faqs: [
      {
        question: "How do I order Honey & Salt in DHA Phase 6, Lahore?",
        answer:
          "Build your cookie box or custom catering tray on our website and tap Send Order to @honeyandsaltofficial on Instagram DM. Custom platters and cakes require 2–3 days advance notice.",
      },
      {
        question: "Which areas of Lahore does Honey & Salt serve?",
        answer:
          "We primarily serve DHA Phase 6, DHA Phase 5, DHA Phase 3 (Y-Block), Gulberg II & III, Cantt, and Model Town via scheduled pre-orders and curated drops.",
      },
    ],
  },
  {
    slug: "dha-phase-6-lahore-dholki-high-tea-grazing-guide",
    title: "Hosting a DHA Phase 6 Dholki or High Tea: The Modern Lahori Grazing Guide",
    city: "lahore",
    category: "Tablescaping & Events",
    publishedAt: "December 2026",
    readTime: "5 min read",
    excerpt:
      "How to balance molten Lotus blondies, bento bites, chicken tikka rolls, and live Kashmiri chai for 30 to 150 guests in DHA Lahore.",
    coverImage: "/images/editorial/grazing-tables.png",
    cityTag: "Lahore DHA Phase 6",
    featuredBoxId: "styled-grazing-tables-thaal",
    featuredBoxLabel: "Build Your Lahore Dawat Menu",
    pullQuote:
      "A great Lahori dawat feels like an architectural courtyard—tiered heights, warm brass glow, and something memorable in every corner.",
    content: [
      "Planning a dholki, bridal shower, or family high tea in DHA Phase 6 or Gulberg often comes down to one challenge: offering enough variety without turning the dessert table into visual clutter.",
      "Our Lahore tablescaping blueprint pairs three complementary textures: molten-core cookies (Salted Caramel & Double Chocolate Lotus), structured bite-sized treats (Bento Bites, Magic Layered Brownies, and Cakesicles), and warm savory anchors like Halal Chicken Tikka Rolls.",
      "We style every spread using burgundy florals, warm sandstone ceramics, and hammered brass risers—finished with steaming Kashmiri chai so guests linger well past midnight.",
    ],
    faqs: [
      {
        question: "How far in advance should I book a Lahore dholki grazing table?",
        answer:
          "For custom sweet grazing platters and dholki tablescapes in DHA Phase 6 and Gulberg, we recommend reaching out via @honeyandsaltofficial at least 5–7 days prior (and 2–3 weeks during peak winter wedding season).",
      },
      {
        question: "Can I customize the exact cookie and brownie flavors for my event?",
        answer:
          "Yes—use our drag-and-drop Custom Catering Menu Builder on the Catering page to pick exact tray quantities and send your list directly to our Instagram DM.",
      },
    ],
  },
  {
    slug: "honey-khewra-salt-and-kashmiri-chai-pairings",
    title: "Honey, Khewra Salt & Kashmiri Chai: Why Contrast Defines Our Lahore Recipes",
    city: "lahore",
    category: "Lahori Heritage",
    publishedAt: "November 2026",
    readTime: "4 min read",
    excerpt:
      "From salted honey lattes to flaky sea salt over dark chocolate ganache, exploring the sweet-and-savory tension in our name.",
    coverImage: "/images/menu/cookies-hero.jpg",
    cityTag: "Lahore Heritage",
    featuredBoxId: "kashmiri-chai-salted-honey-latte",
    featuredBoxLabel: "Explore Chai & Beverage Pairings",
    pullQuote:
      "Sweetness alone tires the palate; a single pinch of mineral salt wakes up cocoa, caramel, and toasted nuts all at once.",
    content: [
      "Why 'Honey & Salt'? Because Pakistani culinary memory has always understood contrast—the interplay of floral wildflower sweetness with mineral saltiness from the ancient Khewra salt range.",
      "In our Salted Caramel Cookie, flaky salt cuts through rich milk chocolate and browned butter so every bite stays crisp rather than cloying. In our Kashmiri Chai service, subtle saltiness deepens the roasted green tea leaves before cream, rosewater notes, and honeyed pastries take the stage.",
      "That single flavor philosophy connects our Lahore DHA Phase 6 boxes with our Dubai majlis hampers and Houston clean-label drops.",
    ],
    faqs: [
      {
        question: "Are all Honey & Salt desserts 100% halal?",
        answer:
          "Yes. Every single cookie, brownie, cake, savory roll, and beverage across Lahore, Dubai, and Houston is prepared 100% halal.",
      },
    ],
  },

  // === DUBAI E-E-A-T BLOGS ===
  {
    slug: "dubai-luxury-eid-ramadan-cookie-gifting-guide",
    title: "Dubai Corporate & Eid Gifting: Why Small-Batch Halal Cookie Boxes Outshine Generic Hampers",
    city: "dubai",
    category: "Tablescaping & Events",
    publishedAt: "December 2026",
    readTime: "4 min read",
    excerpt:
      "Elevating DIFC client gifting and Jumeirah Ramadan majlis tables with clean-ingredient stuffed cookies and custom-branded boxes.",
    coverImage: "/images/menu/drop-12ct.png",
    cityTag: "Dubai, UAE",
    featuredBoxId: "seasonal-cookie-drop-boxes",
    featuredBoxLabel: "Inquire About Dubai Gift Boxes",
    pullQuote:
      "In Dubai's hospitality culture, the best gift box is the one opened immediately around the majlis table—not left untouched on a shelf.",
    content: [
      "Corporate and holiday gifting in Dubai—especially across DIFC, Downtown Dubai, and Business Bay—often falls into the trap of impersonal, mass-produced date tins or overly sweet factory chocolates.",
      "Honey & Salt Dubai brings warm Lahori mehman-nawazi into luxury contemporary gifting: thick, freshly baked Salted Caramel and Double Chocolate Lotus cookies packed in burgundy-and-brass accented boxes with custom company stickers or handwritten Eid cards.",
      "Every batch is 100% halal and baked without artificial food dyes or industrial seed oils—giving executive teams and private hosts a gift that feels genuinely handcrafted.",
    ],
    faqs: [
      {
        question: "Do you offer custom logo stickers or handwritten notes for Dubai corporate gifts?",
        answer:
          "Yes. Corporate gifting boxes in Dubai can include custom-branded sleeves, logo stickers, and personalized Eid or client appreciation cards.",
      },
      {
        question: "Which Dubai neighborhoods can request catering and gifting?",
        answer:
          "We coordinate custom gifting and grazing tablescapes across Downtown Dubai, DIFC, Jumeirah, Business Bay, Dubai Marina, and Palm Jumeirah.",
      },
    ],
  },
  {
    slug: "majlis-tablescaping-dubai-kashmiri-chai-bar",
    title: "Designing a Luxury Majlis Grazing Table & Live Kashmiri Chai Bar in Dubai",
    city: "dubai",
    category: "Lahori Heritage",
    publishedAt: "November 2026",
    readTime: "4 min read",
    excerpt:
      "Combining architectural grazing spreads, savory chicken tikka rolls, and steaming rose-pink Kashmiri chai for Dubai villas and launches.",
    coverImage: "/images/editorial/corporate-catering.png",
    cityTag: "Dubai, UAE",
    featuredBoxId: "kashmiri-chai-salted-honey-latte",
    featuredBoxLabel: "Book a Dubai Chai & Grazing Bar",
    pullQuote:
      "Nothing turns a formal Dubai reception into an intimate gathering faster than the aroma of freshly brewed cardamom and Kashmiri chai.",
    content: [
      "Whether hosting a winter villa majlis in Jumeirah or a luxury brand preview in Downtown Dubai, guests remember sensory warmth over sterile catering chafing dishes.",
      "Our Dubai event setups blend architectural grazing tables—layered with stuffed cookies, Lotus blondies, brownies, and savory chicken tikka rolls—with a live Kashmiri chai service poured hot with crushed pistachios.",
      "Use our drag-and-drop catering builder to select your preferred sweet-and-savory ratio in AED and send your tailored spread directly to our concierge via Instagram DM.",
    ],
    faqs: [
      {
        question: "What is included in a Dubai Majlis grazing setup?",
        answer:
          "Every custom setup includes tiered styling, curated sweet and savory trays (cookies, brownies, cakesicles, chicken tikka rolls), and optional live Kashmiri chai service.",
      },
    ],
  },
  {
    slug: "dubai-halal-clean-label-bakery-standards",
    title: "What Clean-Label 100% Halal Baking Means for Modern Dubai Families",
    city: "dubai",
    category: "Clean Baking",
    publishedAt: "October 2026",
    readTime: "3 min read",
    excerpt:
      "Why discerning Dubai hosts are moving away from seed oils and synthetic food coloring toward real-butter small-batch desserts.",
    coverImage: "/images/menu/drop-3ct.png",
    cityTag: "Dubai, UAE",
    featuredBoxId: "salted-caramel-cookie",
    featuredBoxLabel: "Explore Dubai Menu (AED)",
    pullQuote:
      "Real butter, pure honey, and honest halal sourcing taste unmistakably different from the very first bite.",
    content: [
      "Across Dubai, families and wellness-minded hosts are scrutinizing dessert labels more closely than ever. Artificial dyes, corn syrup glazes, and refined seed oils leave pastries heavy and overly sweet.",
      "Honey & Salt's small-batch discipline eliminates those shortcuts—delivering rich dark chocolate, caramelized Biscoff, and flaky sea salt with a clean ingredient profile you can serve proudly to both children and executive guests.",
    ],
    faqs: [
      {
        question: "Can Dubai orders accommodate gluten-free or dairy-free guests?",
        answer:
          "Yes—please note any dietary requirements in our Catering Builder or Instagram DM and our kitchen will tailor gluten-free or dairy-free options.",
      },
    ],
  },

  // === HOUSTON E-E-A-T BLOGS ===
  {
    slug: "clean-baking-zero-seed-oils-halal-craft",
    title: "Clean Baking in Houston: Why We Bake 100% Halal Without Seed Oils or Artificial Dyes",
    city: "houston",
    category: "Clean Baking",
    publishedAt: "December 2026",
    readTime: "5 min read",
    excerpt:
      "Inside our Greater Houston, Katy & Richmond micro-wholesale kitchen: 100% halal sourcing, zero seed oils, no corn syrup, and keto/GF bakes.",
    coverImage: "/images/menu/cookies-hero.jpg",
    cityTag: "Houston, TX",
    featuredBoxId: "seasonal-cookie-drop-boxes",
    featuredBoxLabel: "Order Houston Cookie Drops ($)",
    pullQuote:
      "Luxury is knowing every single ingredient in the dough—and trusting it enough to hand straight to your children and clients.",
    content: [
      "Walk into most commercial bakeries in Houston and the ingredient label tells a quiet story of shortcuts: industrial soybean and canola blends, high-fructose corn syrup for artificial chew, and synthetic dyes.",
      "Across our mama-run Houston micro-wholesale kitchen serving Katy, Richmond, and Harvest Green, we built every recipe from the opposite direction. Every batch is 100% halal and crafted strictly without added seed oils, artificial food dyes, or corn syrup.",
      "From our 3-count ($25), 6-count ($50), and 12-count ($90) seasonal drops to keto tahini cookies, blueberry flax cookies, and gluten-free banana bread loaves, clean ingredients remain our non-negotiable foundation.",
    ],
    faqs: [
      {
        question: "Are Honey & Salt Houston baked goods completely free of seed oils and food dyes?",
        answer:
          "Yes. Every small-batch cookie, brownie, loaf, and savory item from Honey & Salt Houston is 100% halal and made with no added seed oils, no artificial food dyes, and no corn syrup.",
      },
      {
        question: "Where can I find Honey & Salt pastries around Houston and Katy?",
        answer:
          "In addition to local pickup drops and direct catering via @honeyandsalthouston, our bakes partner with local cafés including Copan Coffee Lab, Shaam Chai & Coffee, Alef & Bean, and Yemeni Coffee Co.",
      },
    ],
  },
  {
    slug: "houston-halal-corporate-catering-chai-stations",
    title: "Halal Corporate Catering & Live Kashmiri Chai Bars for Houston Offices",
    city: "houston",
    category: "Tablescaping & Events",
    publishedAt: "November 2026",
    readTime: "4 min read",
    excerpt:
      "Upgrade Downtown Houston, Energy Corridor, and Katy team meetings with chicken tikka rolls, cookie boxes, and recurring breakroom drops.",
    coverImage: "/images/editorial/corporate-catering.png",
    cityTag: "Houston, TX",
    featuredBoxId: "chicken-tikka-rolls",
    featuredBoxLabel: "Plan Houston Corporate Catering",
    pullQuote:
      "When an office breakfast features warm chicken tikka rolls and steaming Kashmiri chai instead of stale bagels, everyone shows up early.",
    content: [
      "Finding inclusive, 100% halal corporate catering in Houston that feels elevated—not greasy or generic—has long been a headache for executive assistants and office managers.",
      "Honey & Salt Houston handles weekly or monthly breakroom deliveries, team appreciation cookie boxes, sandwich and savory platters, chicken tikka rolls, and live Kashmiri chai stations tailored for Downtown Houston, Energy Corridor, Katy, and Sugar Land offices.",
      "Client holiday gifting packages also include custom logo stickers or handwritten notes so every box reinforces your brand.",
    ],
    faqs: [
      {
        question: "What are the budget tiers for Houston grazing tables and corporate catering?",
        answer:
          "Grazing tables and corporate packages typically range across $1,000–$2,500 and $2,500–$5,000 tiers, with custom quotes available for smaller office cookie boxes and recurring breakroom deliveries.",
      },
    ],
  },
  {
    slug: "houston-wedding-grazing-tables-halal-tablescapes",
    title: "Styling Halal Wedding & Nikkah Grazing Tables in Houston, Katy & Richmond",
    city: "houston",
    category: "Tablescaping & Events",
    publishedAt: "October 2026",
    readTime: "4 min read",
    excerpt:
      "From Berry Chantilly cakes and 9-inch cheesecakes to stuffed cookies and savory platters for modern Houston weddings.",
    coverImage: "/images/editorial/grazing-tables.png",
    cityTag: "Houston, TX",
    featuredBoxId: "styled-grazing-tables-thaal",
    featuredBoxLabel: "Build Your Houston Grazing Menu",
    pullQuote:
      "Every Houston wedding grazing table blends South Asian warmth with clean, modern editorial styling.",
    content: [
      "Modern nikkahs, mehndis, and bridal showers across Katy, Richmond, and Sugar Land are trading rigid buffet lines for interactive, abundant grazing tables.",
      "Our Houston tablescaping team pairs small-batch stuffed cookies, double-fudge brownies, cinnamon buns with cream cheese frosting, and custom 7\"/9\" cheesecakes or dairy-free berry chantilly cakes with savory platters so every guest finds a favorite.",
    ],
    faqs: [
      {
        question: "Can Honey & Salt Houston customize gluten-free, dairy-free, or sugar-free cakes for weddings?",
        answer:
          "Yes—we craft custom gluten-free, dairy-free, and sugar-free celebration bakes (including Berry Chantilly cakes and GF banana bread) upon advance request.",
      },
    ],
  },
];
