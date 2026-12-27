export const categories = [
  { id: "all", name: "All Shirts" },
  { id: "egyptian", name: "Egyptian Cotton" },
  { id: "swiss", name: "Swiss Poplin" },
  { id: "sea-island", name: "Sea Island" },
  { id: "oxford", name: "Oxford & Twill" },
];

export const products = [
  {
    id: 1,
    name: "The Atlas",
    subtitle: "Egyptian Cotton Broadcloth",
    category: "egyptian",
    price: 7500,
    priceFormatted: "₹7,500",
    color: "#FFFFFF",
    accent: "#E8E4DF",
    tag: "BESTSELLER",
    threadCount: "140s Two-Ply",
    collar: "Classic Semi-Spread",
    cuff: "Two-Button Rounded",
    description:
      "Crafted from rare Giza 87 Egyptian long-staple cotton. Naturally silky, extraordinarily breathable, and finished with Australian mother-of-pearl buttons.",
    swatches: [
      { name: "Pure Alabaster", color: "#FFFFFF", accent: "#E8E4DF" },
      { name: "Cream Cashmere", color: "#F7F3EC", accent: "#DFD7CA" },
      { name: "Celeste Blue", color: "#EBF2F7", accent: "#CCDCE8" },
      { name: "Sage Mist", color: "#E8EFE8", accent: "#C6D8C6" },
    ],
    sizes: ["38", "39", "40", "42", "44"],
  },
  {
    id: 2,
    name: "The Meridian",
    subtitle: "Swiss Poplin Weave",
    category: "swiss",
    price: 8200,
    priceFormatted: "₹8,200",
    color: "#F5EFE6",
    accent: "#D9CDBF",
    tag: "NEW",
    threadCount: "160s High-Twist",
    collar: "Cutaway Spread",
    cuff: "French Cuff",
    description:
      "Woven in the Swiss Alps using pristine Alpine spring water in the finishing process. An exceptionally smooth poplin that drapes with aristocratic poise.",
    swatches: [
      { name: "Almond Ivory", color: "#F5EFE6", accent: "#D9CDBF" },
      { name: "Optic White", color: "#FFFFFF", accent: "#E0DDD8" },
      { name: "Powder Blue", color: "#EAF0F6", accent: "#C5D5E4" },
      { name: "Rose Quartz", color: "#F9ECEB", accent: "#E4CBC9" },
    ],
    sizes: ["39", "40", "42", "44"],
  },
  {
    id: 3,
    name: "The Sovereign",
    subtitle: "West Indian Sea Island Cotton",
    category: "sea-island",
    price: 9800,
    priceFormatted: "₹9,800",
    color: "#E8EFE8",
    accent: "#C8D9C8",
    tag: "LIMITED",
    threadCount: "200s Superfine",
    collar: "English Spread",
    cuff: "Single Convertible",
    description:
      "Recognized worldwide as the crown jewel of cotton. Handpicked in Barbados, offering the tactile softness of cashmere and the luminous sheen of silk.",
    swatches: [
      { name: "Pine Mist", color: "#E8EFE8", accent: "#C8D9C8" },
      { name: "Pure White", color: "#FFFFFF", accent: "#E2DCD5" },
      { name: "Champagne Silver", color: "#EFECE6", accent: "#D3CDBC" },
      { name: "Glacier Blue", color: "#E5EEF3", accent: "#BDD1DE" },
    ],
    sizes: ["38", "40", "42", "44"],
  },
  {
    id: 4,
    name: "The Consul",
    subtitle: "Pima Long-Staple Cotton",
    category: "egyptian",
    price: 6900,
    priceFormatted: "₹6,900",
    color: "#EEF0F5",
    accent: "#CDD2DF",
    tag: "",
    threadCount: "120s Compact",
    collar: "Button-Down Roll",
    cuff: "Mitered Barrel",
    description:
      "Tailored for the modern boardroom and transatlantic journeys. Wrinkle-resistant natural finish without any chemical coatings.",
    swatches: [
      { name: "Steel Celeste", color: "#EEF0F5", accent: "#CDD2DF" },
      { name: "Crisp White", color: "#FFFFFF", accent: "#E5E2DC" },
      { name: "Sand Drift", color: "#F4EFE6", accent: "#D6CCA4" },
    ],
    sizes: ["38", "39", "40", "42", "44"],
  },
];

export const bestsellers = [
  {
    id: 5,
    name: "The Envoy",
    subtitle: "French Twill Weave",
    category: "oxford",
    price: 8900,
    priceFormatted: "₹8,900",
    color: "#F9F5F0",
    accent: "#E0D5C7",
    tag: "SIGNATURE",
    threadCount: "140s Diagonal Twill",
    collar: "Semi-Spread Collar",
    cuff: "Two-Button Rounded",
    description:
      "A subtle diagonal texture that catches ambient light with understated distinction. The fabric feels substantial yet exceptionally supple against the skin.",
    swatches: [
      { name: "Champagne Twill", color: "#F9F5F0", accent: "#E0D5C7" },
      { name: "Pristine White", color: "#FFFFFF", accent: "#DFDAD2" },
      { name: "Sky Twill", color: "#EAF1F7", accent: "#C2D5E6" },
    ],
    sizes: ["38", "39", "40", "42", "44"],
  },
  {
    id: 6,
    name: "The Prestige",
    subtitle: "Dual-Ply Oxford Pinpoint",
    category: "oxford",
    price: 7200,
    priceFormatted: "₹7,200",
    color: "#F0F5F0",
    accent: "#CADACA",
    tag: "COVETED",
    threadCount: "100s 2-Ply Pinpoint",
    collar: "Hidden Button-Down",
    cuff: "Single-Button Angle",
    description:
      "An elevated interpretation of the Oxford shirt. Refined enough for bespoke tailoring, relaxed enough for open-collar elegance.",
    swatches: [
      { name: "Mint Pinpoint", color: "#F0F5F0", accent: "#CADACA" },
      { name: "Classic White", color: "#FFFFFF", accent: "#E0DCD4" },
      { name: "Classic Blue", color: "#E9F0F8", accent: "#BED0E4" },
    ],
    sizes: ["39", "40", "42", "44"],
  },
  {
    id: 7,
    name: "The Luminary",
    subtitle: "Herringbone Weave",
    category: "swiss",
    price: 9200,
    priceFormatted: "₹9,200",
    color: "#F5F0F5",
    accent: "#DDD0DD",
    tag: "LIMITED RUN",
    threadCount: "160s Micro-Herringbone",
    collar: "Windsor Wide Spread",
    cuff: "Double French Cuff",
    description:
      "Microscopic chevron weave engineered in St. Gallen. Imparts subtle depth and character, turning a monochrome ensemble into a masterclass in texture.",
    swatches: [
      { name: "Heather Mauve", color: "#F5F0F5", accent: "#DDD0DD" },
      { name: "Snow White", color: "#FFFFFF", accent: "#DDD9D0" },
      { name: "Silver Ash", color: "#ECECEC", accent: "#C8C8C8" },
    ],
    sizes: ["38", "40", "42", "44"],
  },
];

export const testimonials = [
  {
    id: 1,
    quote:
      "The Atlas is unlike anything I've worn. The collar has a natural stiffness without feeling choked, and the drape after a 12-hour day in meetings is still razor sharp.",
    name: "Arjun Mehta",
    title: "Founder, Meridian Capital",
    city: "Mumbai",
    rating: 5,
    shirtBought: "The Atlas — Size 40",
  },
  {
    id: 2,
    quote:
      "I have bought bespoke shirts from Savile Row and Milan. TaGo delivers the identical 22-stitches-per-inch precision and hand-rolled hems right here in India.",
    name: "Rahul Singhania",
    title: "Creative Director",
    city: "New Delhi",
    rating: 5,
    shirtBought: "The Sovereign — Size 42",
  },
  {
    id: 3,
    quote:
      "Three months and twenty dry cleans in, the mother-of-pearl buttons and cuff structure are as immaculate as day one. This is genuine generational craftsmanship.",
    name: "Vikram Patel",
    title: "Partner, Axis Ventures",
    city: "Bengaluru",
    rating: 5,
    shirtBought: "The Meridian — Size 39",
  },
];

export const stats = [
  { val: 4.9, prefix: "", suffix: "★", label: "Customer Rating", desc: "From over 1,800 verified reviews" },
  { val: 2400, prefix: "", suffix: "+", label: "Shirts Crafted", desc: "Individually inspected & numbered" },
  { val: 12, prefix: "", suffix: "", label: "Fabric Origins", desc: "Egypt, Switzerland, Italy & Caribbean" },
  { val: 100, prefix: "", suffix: "%", label: "Handfinished", desc: "22 stitches per inch single-needle" },
];

export const brandMetrics = [
  { val: 2026, prefix: "", suffix: "", label: "Year Founded" },
  { val: 100, prefix: "", suffix: "%", label: "Bespoke Inspection" },
  { val: 16, prefix: "", suffix: "", label: "Heritage Mills" },
  { val: 0, prefix: "", suffix: "", label: "Zero Compromises" },
];

export const craftHighlights = [
  {
    num: "01",
    title: "Single-Needle 22 SPI",
    desc: "While commercial shirts settle for 12–14 stitches per inch, TaGo mandates 22 stitches per inch for seams that never pucker or fray.",
    detail: "Double-folded French seams that feel seamless against skin.",
  },
  {
    num: "02",
    title: "Australian Mother-of-Pearl",
    desc: "4mm thick genuine Pinctada Maxima pearl buttons, carved from sustainable Australian oyster shells and cross-stitched with lock-stitch security.",
    detail: "Heat-sealed shank stitching preventing button looseness.",
  },
  {
    num: "03",
    title: "Floating Canvas Interlining",
    desc: "We use non-fused, floating brushed cotton interlining in our collars and cuffs, allowing them to mold organically to your neck with repeated wear.",
    detail: "Maintains crisp silhouette without blistering or stiffness.",
  },
  {
    num: "04",
    title: "Split-Yoke Construction",
    desc: "Our two-piece mitered split yoke is cut on the bias (45° angle) across the shoulders, ensuring complete range of motion with zero back tension.",
    detail: "Moves smoothly whether driving, writing, or gesturing.",
  },
];
