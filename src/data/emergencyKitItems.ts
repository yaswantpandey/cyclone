export type KitCategory = "water" | "food" | "light" | "medical" | "gear" | "docs" | "kids";

export interface KitItem {
  id: string;
  name: string;
  category: KitCategory;
  rationDetails: string;
  whyNeeded: string;
  isPacked: boolean;
  priority: "essential" | "recommended";
}

export interface DetectiveMission {
  id: number;
  title: string;
  desc: string;
  done: boolean;
  icon: string;
}

export const DEFAULT_DETECTIVE_MISSIONS: DetectiveMission[] = [
  {
    id: 1,
    title: "Flashlight Inspector",
    desc: "Find every flashlight in the house, check the batteries, and turn each one ON!",
    done: true,
    icon: "🔦",
  },
  {
    id: 2,
    title: "Water Bottle Sentry",
    desc: "Help count clean water bottles in the kitchen and store them away from the floor.",
    done: true,
    icon: "💧",
  },
  {
    id: 3,
    title: "Comfort Scout",
    desc: "Choose one favorite book, coloring pad, or small stuffed toy to put in your backpack.",
    done: false,
    icon: "🧸",
  },
  {
    id: 4,
    title: "Safe Spot Explorer",
    desc: "Walk with grown-ups to test your interior safe room (away from glass windows!).",
    done: false,
    icon: "🏠",
  },
];

export const DEFAULT_KIT_ITEMS: KitItem[] = [
  {
    id: "water-rations",
    name: "3-Day Drinking Water Rations",
    category: "water",
    rationDetails: "1 Gallon (3.8 Liters) per person per day",
    whyNeeded: "Municipal pipes can flood or lose pressure during severe storms.",
    isPacked: true,
    priority: "essential",
  },
  {
    id: "water-purification",
    name: "Water Purification Tablets or Filter",
    category: "water",
    rationDetails: "1 pack of chlorine dioxide or portable squeeze filter",
    whyNeeded: "Ensures emergency groundwater is safe from bacteria and runoff silt.",
    isPacked: false,
    priority: "essential",
  },
  {
    id: "water-canteen",
    name: "Durable Water Canteens or Bladders",
    category: "water",
    rationDetails: "1 lightweight leakproof bottle per family member",
    whyNeeded: "Easy to carry in hands or backpack if evacuating quickly.",
    isPacked: true,
    priority: "recommended",
  },
  {
    id: "food-cans",
    name: "3-Day Ready-to-Eat Canned Meals",
    category: "food",
    rationDetails: "Tuna, chicken, hearty beans, chili, and ready stews",
    whyNeeded: "Provides high protein and needs no refrigeration or stove power.",
    isPacked: true,
    priority: "essential",
  },
  {
    id: "food-opener",
    name: "Manual Hand Can Opener",
    category: "food",
    rationDetails: "Rotary mechanical opener",
    whyNeeded: "Electric openers will not work without wall power!",
    isPacked: true,
    priority: "essential",
  },
  {
    id: "food-energy",
    name: "High-Energy Bars, Nuts & Dried Fruits",
    category: "food",
    rationDetails: "Granola bars, trail mix, peanut butter pouches",
    whyNeeded: "Quick carbohydrate energy that stays fresh for months.",
    isPacked: false,
    priority: "essential",
  },
  {
    id: "food-infant",
    name: "Baby Formula & Infant Food Pouches",
    category: "food",
    rationDetails: "Powdered formula, sterile bottles, pureed fruit",
    whyNeeded: "Special nutritional needs for the littlest family members.",
    isPacked: false,
    priority: "recommended",
  },
  {
    id: "power-radio",
    name: "Solar & Hand-Crank Emergency NOAA/FM Radio",
    category: "light",
    rationDetails: "With built-in crank generator and USB charging",
    whyNeeded: "Receives government weather updates when cellular network is down.",
    isPacked: true,
    priority: "essential",
  },
  {
    id: "power-flashlight",
    name: "LED Flashlights & Hands-Free Headlamps",
    category: "light",
    rationDetails: "At least 1 per adult + 1 spare per family",
    whyNeeded: "Headlamps keep both hands free for packing or carrying children.",
    isPacked: true,
    priority: "essential",
  },
  {
    id: "power-batteries",
    name: "Spare Alkaline Batteries in Sealed Bag",
    category: "light",
    rationDetails: "AA and AAA packs in a waterproof ziplock",
    whyNeeded: "Power outages from cyclones often last 3 to 7 days.",
    isPacked: false,
    priority: "essential",
  },
  {
    id: "power-bank",
    name: "20,000mAh Portable Phone Power Bank",
    category: "light",
    rationDetails: "Fully charged with braided USB-C and Lightning cables",
    whyNeeded: "Keeps smartphones alive for emergency SMS and GPS location.",
    isPacked: true,
    priority: "essential",
  },
  {
    id: "power-matches",
    name: "Waterproof Matches or Sealed Lighter",
    category: "light",
    rationDetails: "Windproof storm matches in airtight case",
    whyNeeded: "Emergency heating or lighting candles in dry rooms.",
    isPacked: false,
    priority: "recommended",
  },
  {
    id: "med-rx",
    name: "7-Day Supply of Daily Prescription Medicines",
    category: "medical",
    rationDetails: "Heart, blood pressure, asthma inhalers, insulin",
    whyNeeded: "Pharmacies will likely remain closed for several days after landfall.",
    isPacked: true,
    priority: "essential",
  },
  {
    id: "med-firstaid",
    name: "Comprehensive First Aid Box",
    category: "medical",
    rationDetails: "Bandages, sterile gauze rolls, antiseptic, adhesive tape",
    whyNeeded: "Treats scratches, small cuts, and debris injuries immediately.",
    isPacked: true,
    priority: "essential",
  },
  {
    id: "med-thermal",
    name: "Mylar Thermal Space Blankets",
    category: "medical",
    rationDetails: "1 silver reflective foil blanket per person",
    whyNeeded: "Prevents hypothermia if caught in cold driving rain or wet clothes.",
    isPacked: false,
    priority: "essential",
  },
  {
    id: "med-masks",
    name: "N95 Respirator Dust Masks",
    category: "medical",
    rationDetails: "2 per person",
    whyNeeded: "Protects lungs from flood debris dust, insulation, and mold spores.",
    isPacked: false,
    priority: "recommended",
  },
  {
    id: "gear-whistle",
    name: "High-Decibel Emergency Rescue Whistle",
    category: "gear",
    rationDetails: "Pealess whistle on a lanyard",
    whyNeeded: "A whistle carries 1 mile over storm roar without exhausting your vocal cords!",
    isPacked: true,
    priority: "essential",
  },
  {
    id: "gear-poncho",
    name: "Heavy-Duty Rain Ponchos & Windbreakers",
    category: "gear",
    rationDetails: "Rip-stop waterproof hooded ponchos",
    whyNeeded: "Keeps core body dry while navigating between house and vehicle.",
    isPacked: true,
    priority: "essential",
  },
  {
    id: "gear-boots",
    name: "Sturdy Closed-Toe Walking or Rain Boots",
    category: "gear",
    rationDetails: "Thick rubber or leather soles",
    whyNeeded: "Protects feet from hidden nails, sheet metal, and sharp glass in puddles.",
    isPacked: false,
    priority: "essential",
  },
  {
    id: "gear-gloves",
    name: "Heavy-Duty Work Gloves",
    category: "gear",
    rationDetails: "Puncture-resistant leather/canvas gloves",
    whyNeeded: "Safely move broken tree branches and sharp debris out of doorways.",
    isPacked: false,
    priority: "recommended",
  },
  {
    id: "docs-folder",
    name: "Waterproof Zipper Pouch for ID & Documents",
    category: "docs",
    rationDetails: "IDs, birth certificates, deeds, insurance policy numbers",
    whyNeeded: "Critical proof for accessing emergency shelters and relief aid.",
    isPacked: true,
    priority: "essential",
  },
  {
    id: "docs-cash",
    name: "Small Denomination Emergency Cash ($10, $20)",
    category: "docs",
    rationDetails: "$100 to $200 in small bills and coins",
    whyNeeded: "Credit card terminals and bank ATMs stop working when power is down.",
    isPacked: false,
    priority: "essential",
  },
  {
    id: "kids-comfort",
    name: "Children's Comfort Item & Activity Pack",
    category: "kids",
    rationDetails: "Favorite small stuffed animal, coloring book, and crayons",
    whyNeeded: "Calms young children and reduces storm anxiety during shelter stays.",
    isPacked: true,
    priority: "recommended",
  },
  {
    id: "pets-kit",
    name: "Pet Carrier, Leash & 3-Day Pet Kibble",
    category: "kids",
    rationDetails: "Sturdy pet crate, collar with phone tag, canned/dry pet food",
    whyNeeded: "Most emergency shelters require pets to be crated or leashed for safety.",
    isPacked: false,
    priority: "recommended",
  },
];
