export type NavItem = {
  label: string;
  href: string;
  hasDropdown: boolean;
};

export const navItems: NavItem[] = [
  { label: "Solutions", href: "#", hasDropdown: true },
  { label: "Features", href: "/#features", hasDropdown: false },
  { label: "Pricing", href: "/#pricing", hasDropdown: false },
  { label: "Blog", href: "/blogs", hasDropdown: true },
  { label: "Restaurants", href: "/restaurants", hasDropdown: false },
  { label: "Food", href: "/foods", hasDropdown: true },
];

export type TrustAvatar = { name: string; src: string };

export const trustAvatars: TrustAvatar[] = [
  {
    name: "John Doe",
    src: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
  },
  {
    name: "Robert Johnson",
    src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
  },
  {
    name: "Jane Smith",
    src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
  },
  {
    name: "Emily Davis",
    src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
  },
];

export type BreakdownRow = {
  label: string;
  rating: "Bad" | "Okay" | "Good" | "None";
};

export type ProductCard = {
  id: string;
  name: string;
  brand: string;
  score: number;
  rating: string;
  scoreTone: "bad" | "okay" | "good";
  thumbnails: string[];
  oliverSays: string;
  breakdown: BreakdownRow[];
};

export const productCards: ProductCard[] = [
  {
    id: "fig-olive-crackers",
    name: "Fig and Olive Crackers, Fig and Olive",
    brand: "Lesley Stowe",
    score: 46,
    rating: "Avoid",
    scoreTone: "bad",
    thumbnails: [
      "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=300&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1605522561233-768ad7a8fabf?q=80&w=300&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576867757603-05b134ebc379?q=80&w=300&auto=format&fit=crop",
    ],
    oliverSays:
      "This product's low score mainly comes from the processed sugars. Like honey and brown sugar, which can impact your family's health when consumed frequently, especially for kids who are still developing. Additionally, there are several additives that aren't ideal for your goal of avoiding processed foods, making this a choice to consider more carefully.",
    breakdown: [
      { label: "Processed sugars", rating: "Bad" },
      { label: "Additives", rating: "Bad" },
      { label: "Whole grains", rating: "Okay" },
    ],
  },
  {
    id: "olipop-strawberry",
    name: "Strawberry Vanilla Sparkling Tonic, Strawberry Vanilla",
    brand: "Olipop",
    score: 100,
    rating: "Excellent",
    scoreTone: "good",
    thumbnails: [
      "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?q=80&w=300&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1622597467836-f3e6707e1191?q=80&w=300&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1599909533585-e2552ee9b2da?q=80&w=300&auto=format&fit=crop",
    ],
    oliverSays:
      "This drink's high score is thanks to its simple and wholesome ingredients like strawberry juice and natural fibers, with no harmful additives or processed sugars, making it a great choice for your kids while still feeling like a treat!",
    breakdown: [
      { label: "Seed Oils", rating: "None" },
      { label: "Natural fibers", rating: "Good" },
      { label: "Added sugars", rating: "Okay" },
    ],
  },
  {
    id: "honey-mama-bar",
    name: "Cocoa Lavender Truffle Bar",
    brand: "Honey Mama's",
    score: 78,
    rating: "Good",
    scoreTone: "good",
    thumbnails: [
      "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?q=80&w=300&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511381939415-e44015466834?q=80&w=300&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511381939415-c1de5fe46e1d?q=80&w=300&auto=format&fit=crop",
    ],
    oliverSays:
      "A solid pick — sweetened with raw honey instead of refined sugar and made with whole-food ingredients. A small portion goes a long way, so it makes for a satisfying treat without the additives found in most chocolate bars.",
    breakdown: [
      { label: "Refined sugar", rating: "None" },
      { label: "Whole ingredients", rating: "Good" },
      { label: "Saturated fats", rating: "Okay" },
    ],
  },
];

export const productCard = productCards[0];

export const APP_STORE_URL =
  "https://apps.apple.com/us/app/olive-holistic-food-scanner/id6739765789";
