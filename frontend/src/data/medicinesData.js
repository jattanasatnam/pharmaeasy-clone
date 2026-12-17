/**
 * MedFind Master Product Catalog & Shared E-Commerce Constants
 */

export const MEDICINES_DATA = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    brand: "PharmaLabs UK",
    genericName: "Acetaminophen",
    category: "Tablets",
    price: 3.00,
    originalPrice: 4.50,
    discountPercent: 33,
    rating: 4.8,
    reviewsCount: 142,
    image: "/images/paracetamol.jpg",
    inStock: true,
    stockCount: 85,
    prescriptionRequired: "No",
    packSize: "60 Tablets (6 x 10 Blisters)",
    dosage: "1-2 tablets every 4-6 hours as needed (Max 8 tablets/day)",
    manufacturer: "HealWell Pharma Ltd.",
    composition: "Paracetamol BP 500mg per tablet",
    storage: "Store below 30°C in a dry place, away from light",
    description: "Paracetamol 500mg provides fast and effective relief from mild to moderate aches, headaches, toothaches, muscular aches, and reduces fever. Safe for stomach when taken as directed.",
    highlights: [
      "Fast-acting pain and fever relief",
      "Gentle on the stomach",
      "Clinically proven antipyretic formula"
    ]
  },
  {
    id: 2,
    name: "Vitamin C 1000mg Effervescent",
    brand: "NutriLife Labs",
    genericName: "Ascorbic Acid",
    category: "Vitamins",
    price: 5.00,
    originalPrice: 7.00,
    discountPercent: 28,
    rating: 4.9,
    reviewsCount: 230,
    image: "/images/vitamin_c.jpg",
    inStock: true,
    stockCount: 60,
    prescriptionRequired: "No",
    packSize: "20 Effervescent Tablets",
    dosage: "Dissolve 1 tablet daily in a glass of water (200ml)",
    manufacturer: "NutriLife Nutraceuticals Inc.",
    composition: "Ascorbic Acid (Vitamin C) 1000mg, Zinc 10mg",
    storage: "Store below 25°C, keep tube tightly closed to protect from moisture",
    description: "High-potency Vitamin C 1000mg with Zinc effervescent tablets. Supports natural immune defenses, reduces tiredness and fatigue, and provides powerful daily antioxidant protection.",
    highlights: [
      "1000mg Vitamin C + Zinc immune support",
      "Delicious natural orange effervescent drink",
      "Enhanced bioavailability and fast absorption"
    ]
  },
  {
    id: 3,
    name: "Soothing Herbal Cough Syrup 100ml",
    brand: "ReliefCare",
    genericName: "Dextromethorphan + Menthol",
    category: "Syrups",
    price: 4.00,
    originalPrice: 5.50,
    discountPercent: 27,
    rating: 4.7,
    reviewsCount: 98,
    image: "/images/cough_syrup.jpg",
    inStock: true,
    stockCount: 42,
    prescriptionRequired: "No",
    packSize: "100ml Amber Bottle with Measuring Cup",
    dosage: "Adults: 10ml 3 times daily. Children 6-12: 5ml twice daily.",
    manufacturer: "ReliefCare Pharmaceuticals",
    composition: "Dextromethorphan HBr 10mg/5ml, Menthol 2.5mg, Eucalyptus Oil",
    storage: "Store below 25°C. Do not refrigerate.",
    description: "A dual-action cough syrup formulated to calm persistent dry and tickly coughs while soothing irritated throat membranes with natural menthol and eucalyptus aromatics.",
    highlights: [
      "Soothes tickly, dry, and irritated throats",
      "Non-drowsy daytime formula",
      "Includes precision calibrated dosage cup"
    ]
  },
  {
    id: 4,
    name: "Derma-Clinic Ultra Moisturizing Lotion",
    brand: "Derma-Clinic",
    genericName: "Ceramides + Aloe Vera Hydrating Complex",
    category: "Skin Care",
    price: 6.50,
    originalPrice: 9.00,
    discountPercent: 28,
    rating: 4.8,
    reviewsCount: 310,
    image: "/images/moisturizing_lotion.jpg",
    inStock: true,
    stockCount: 55,
    prescriptionRequired: "No",
    packSize: "250ml Hygienic Pump Bottle",
    dosage: "Apply liberally to clean skin morning and evening or as needed",
    manufacturer: "DermaFresh Cosmedics",
    composition: "Purified Water, Glycerin, Ceramide NP, Aloe Barbadensis Leaf Juice",
    storage: "Store at controlled room temperature 15°C - 30°C",
    description: "Dermatologist-tested, non-comedogenic daily moisturizing lotion. Restores the epidermal barrier, locks in deep moisture for 48 hours, and softens rough, sensitive skin.",
    highlights: [
      "48-hour continuous moisture barrier lock",
      "Formulated with pure organic Aloe Vera & Ceramides",
      "Fragrance-free and hypoallergenic for sensitive skin"
    ]
  },
  {
    id: 5,
    name: "Sweet Dreams Baby Gentle Lotion",
    brand: "TinyCare Essentials",
    genericName: "Natural Chamomile & Shea Butter Infant Emulsion",
    category: "Baby Care",
    price: 7.00,
    originalPrice: 9.50,
    discountPercent: 26,
    rating: 5.0,
    reviewsCount: 185,
    image: "/images/baby_care_lotion.jpg",
    inStock: true,
    stockCount: 30,
    prescriptionRequired: "No",
    packSize: "250ml Soft-Touch Pump Bottle",
    dosage: "Gently smooth over baby's entire body after bath time",
    manufacturer: "TinyCare Pediatric Care Ltd.",
    composition: "Shea Butter, Organic Chamomile Extract, Vitamin E, Sweet Almond Oil",
    storage: "Store in a cool, dry place away from direct sunlight",
    description: "Pediatrician-approved ultra-mild baby lotion. Clinically formulated for delicate infant skin with calming natural chamomile extract to soothe before bedtime.",
    highlights: [
      "Pediatrician and dermatologist approved",
      "Paraben, phthalate, and dye-free",
      "Calming bedtime chamomile botanical aroma"
    ]
  },
  {
    id: 6,
    name: "MintSooth Chewable Antacid Tablets",
    brand: "Mint Relief Healthcare",
    genericName: "Calcium Carbonate 1000mg",
    category: "Tablets",
    price: 3.50,
    originalPrice: 4.80,
    discountPercent: 27,
    rating: 4.6,
    reviewsCount: 120,
    image: "/images/antacid_tablets.jpg",
    inStock: true,
    stockCount: 75,
    prescriptionRequired: "No",
    packSize: "60 Chewable Tablets",
    dosage: "Chew 1-2 tablets thoroughly when symptoms occur. Max 4 tablets/day.",
    manufacturer: "GastroEase Pharma",
    composition: "Calcium Carbonate 1000mg, Natural Peppermint Oil",
    storage: "Store below 30°C in a dry environment",
    description: "Instant relief from acid indigestion, heartburn, and sour stomach. Neutralizes excess stomach acid within seconds of chewing with a refreshing natural mint taste.",
    highlights: [
      "Fast acid neutralization within seconds",
      "Natural refreshing mint flavor",
      "Rich source of dietary bioavailable calcium"
    ]
  },
  {
    id: 7,
    name: "AllerFree 24hr Allergy Relief 10mg",
    brand: "AllerFree Labs",
    genericName: "Cetirizine Hydrochloride",
    category: "Tablets",
    price: 4.50,
    originalPrice: 6.00,
    discountPercent: 25,
    rating: 4.8,
    reviewsCount: 164,
    image: "/images/allergy_relief.jpg",
    inStock: true,
    stockCount: 90,
    prescriptionRequired: "No",
    packSize: "30 Tablets (3 x 10 Blisters)",
    dosage: "1 tablet (10mg) once daily with water",
    manufacturer: "AllerFree Labs Inc.",
    composition: "Cetirizine Hydrochloride BP 10mg",
    storage: "Store below 25°C, protect from moisture",
    description: "Comprehensive 24-hour relief from indoor and outdoor seasonal allergy symptoms including hay fever, pollen, sneezing, itchy runny nose, and allergic skin hives.",
    highlights: [
      "Single daily dose gives all-day 24h relief",
      "Controls sneezing, runny nose, and itchy eyes",
      "Non-drowsy formulation for active daytime comfort"
    ]
  },
  {
    id: 8,
    name: "SunLife Vitamin D3 1000 IU Drops",
    brand: "SunLife Nutraceuticals",
    genericName: "Cholecalciferol Liquid Drops",
    category: "Vitamins",
    price: 8.00,
    originalPrice: 11.00,
    discountPercent: 27,
    rating: 4.9,
    reviewsCount: 140,
    image: "/images/vitamin_d3.jpg",
    inStock: true,
    stockCount: 35,
    prescriptionRequired: "No",
    packSize: "30ml Dropper Bottle",
    dosage: "Take 1-2 drops daily directly on the tongue or mixed with beverage",
    manufacturer: "SunLife Nutraceuticals",
    composition: "Cholecalciferol (Vitamin D3) 1000 IU per calibrated drop, Olive Oil carrier",
    storage: "Store upright below 25°C. Keep bottle tightly closed.",
    description: "Bioactive liquid Vitamin D3 in pure virgin olive oil carrier. Essential for bone density, calcium absorption, dental strength, and optimal immune defense.",
    highlights: [
      "Highly bioavailable liquid Vitamin D3 Cholecalciferol",
      "Precision calibrated dropper for easy micro-dosing",
      "Supports bone density and cellular immune resilience"
    ]
  }
];

export const CATEGORIES_DATA = [
  { name: "All", icon: "💊", count: 8 },
  { name: "Tablets", icon: "🧪", count: 3 },
  { name: "Syrups", icon: "🍯", count: 1 },
  { name: "Vitamins", icon: "✨", count: 2 },
  { name: "Skin Care", icon: "🧴", count: 1 },
  { name: "Baby Care", icon: "👶", count: 1 }
];

export const PROMO_CODES = {
  "WELCOME15": { type: "percent", value: 15, label: "15% Welcome Discount" },
  "FREESHIP": { type: "shipping", value: 0, label: "Free Standard Shipping" },
  "SAVE5": { type: "flat", value: 5.00, minSubtotal: 20.00, label: "$5.00 Off Orders $20+" }
};

export const FREE_SHIPPING_THRESHOLD = 35.00;
export const STANDARD_DELIVERY_FEE = 2.50;
export const TAX_RATE = 0.05; // 5%
