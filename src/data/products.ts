export type Product = {
  id: string;
  name: string;
  brand: string;
  price: number;
  compareAt?: number;
  rating: number; // 0..5
  reviews: number;
  badge?: "New" | "Bestseller" | "Limited";
  colors: string[];
  description: string;
  gradient: {
    from: string;
    via?: string;
    to: string;
  };
  tags: string[];
};

export const products: Product[] = [
  {
    id: "aurora-mug",
    name: "Aurora Ceramic Mug",
    brand: "Gradient Goods",
    price: 18,
    compareAt: 24,
    rating: 4.6,
    reviews: 412,
    badge: "Bestseller",
    colors: ["Sky", "Mint", "Lavender"],
    description: "Hand-glazed mug with a silky matte finish and a comfort handle.",
    gradient: { from: "from-sky-400", via: "via-indigo-300", to: "to-fuchsia-400" },
    tags: ["home", "mugs", "ceramic"],
  },
  {
    id: "nebula-hoodie",
    name: "Nebula Hoodie",
    brand: "Nova Basics",
    price: 64,
    rating: 4.4,
    reviews: 188,
    badge: "New",
    colors: ["Obsidian", "Cloud", "Rose"],
    description: "Midweight fleece hoodie with brushed interior and clean hem.",
    gradient: { from: "from-slate-900", via: "via-violet-700", to: "to-pink-500" },
    tags: ["apparel", "hoodies"],
  },
  {
    id: "prism-bottle",
    name: "Prism Water Bottle",
    brand: "Trail & Tone",
    price: 32,
    compareAt: 40,
    rating: 4.8,
    reviews: 1021,
    badge: "Limited",
    colors: ["Citrus", "Ocean", "Berry"],
    description: "Double-wall insulated bottle that stays cold for 24 hours.",
    gradient: { from: "from-emerald-400", via: "via-teal-300", to: "to-cyan-500" },
    tags: ["outdoors", "bottles"],
  },
  {
    id: "spectrum-tote",
    name: "Spectrum Canvas Tote",
    brand: "Carry Co.",
    price: 28,
    rating: 4.2,
    reviews: 94,
    colors: ["Sand", "Ink", "Poppy"],
    description: "Everyday tote with reinforced handles and an interior pocket.",
    gradient: { from: "from-amber-300", via: "via-orange-300", to: "to-rose-400" },
    tags: ["bags", "canvas"],
  },
  {
    id: "halo-lamp",
    name: "Halo Desk Lamp",
    brand: "Studio Light",
    price: 86,
    rating: 4.7,
    reviews: 256,
    badge: "Bestseller",
    colors: ["Pearl", "Graphite"],
    description: "Adjustable LED lamp with warm-to-cool temperature control.",
    gradient: { from: "from-zinc-200", via: "via-sky-200", to: "to-indigo-300" },
    tags: ["home", "lighting"],
  },
  {
    id: "orbit-earbuds",
    name: "Orbit Wireless Earbuds",
    brand: "Audio Arc",
    price: 119,
    compareAt: 149,
    rating: 4.5,
    reviews: 873,
    colors: ["Midnight", "Ivory"],
    description: "Punchy sound, low-latency mode, and a pocketable charging case.",
    gradient: { from: "from-blue-600", via: "via-indigo-600", to: "to-purple-600" },
    tags: ["tech", "audio"],
  },
  {
    id: "zen-notebook",
    name: "Zen Dot Notebook",
    brand: "Paper Field",
    price: 14,
    rating: 4.3,
    reviews: 67,
    colors: ["Stone", "Sage"],
    description: "Lay-flat notebook with dot grid pages and thick, smooth paper.",
    gradient: { from: "from-lime-200", via: "via-emerald-200", to: "to-teal-300" },
    tags: ["stationery", "notebooks"],
  },
  {
    id: "arc-planter",
    name: "Arc Concrete Planter",
    brand: "Forma",
    price: 38,
    rating: 4.1,
    reviews: 52,
    colors: ["Fog", "Charcoal"],
    description: "Minimal planter with drainage and a soft felt base.",
    gradient: { from: "from-stone-300", via: "via-zinc-200", to: "to-slate-300" },
    tags: ["home", "plants"],
  },
];
