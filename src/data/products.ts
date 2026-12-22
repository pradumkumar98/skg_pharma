export type ProductDivision = "Allopathic" | "Herbal" | "Nutraceutical";

export type DosageForm =
  | "Syrup"
  | "Tablet"
  | "Capsule"
  | "Injection"
  | "Churana";

export interface IngredientItem {
  name: string;
  strength?: string;
}

export interface Product {
  slug: string;
  name: string;
  subtitle: string;
  division: ProductDivision;
  form: DosageForm;
  category: string;
  packing: string;
  image: string;
  shortComposition: string;
  ingredients: IngredientItem[];
  highlights: string[];
  indications: string[];
  storage: string;
  featured?: boolean;
  ingredientsPending?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    slug: "anamol-p-tablets",
    name: "ANAMOL-P Tablets",
    subtitle: "Aceclofenac & Paracetamol Tablets IP",
    division: "Allopathic",
    form: "Tablet",
    category: "Pain & Fever Care",
    packing: "10 × 10 Tablets (Alu-Alu)",
    image: "/images/products/anamol-p-tablets.webp",
    shortComposition: "Aceclofenac 100 mg & Paracetamol 325 mg",
    ingredients: [
      { name: "Aceclofenac IP", strength: "100 mg" },
      { name: "Paracetamol IP", strength: "325 mg" },
    ],
    highlights: [
      "Dual-action analgesic and antipyretic relief",
      "Moisture-protected Alu-Alu blister packaging",
      "Consistent batch purity and rapid onset",
    ],
    indications: [
      "Musculoskeletal pain and joint stiffness",
      "Post-operative inflammation and dental pain",
      "Fever and acute body ache",
    ],
    storage: "Store in a cool, dry & dark place below 25°C. Keep out of reach of children.",
    featured: true,
  },
  {
    slug: "anamol-p-ds-suspension",
    name: "Anamol-P DS Suspension",
    subtitle: "Mefenamic Acid & Paracetamol Oral Suspension",
    division: "Allopathic",
    form: "Syrup",
    category: "Pain & Fever Care",
    packing: "60 ml Bottle with Measuring Cap",
    image: "/images/products/anamol-p-ds-suspension.webp",
    shortComposition: "Mefenamic Acid & Paracetamol Suspension",
    ingredients: [
      { name: "Mefenamic Acid IP", strength: "As per label claim" },
      { name: "Paracetamol IP", strength: "As per label claim" },
    ],
    highlights: [
      "Pediatric-friendly suspension with calibrated 2.5 ml / 5 ml / 10 ml cap",
      "Effective antipyretic & anti-inflammatory action",
      "Amber bottle protection against light degradation",
    ],
    indications: [
      "Pediatric pyrexia (fever) management",
      "Mild to moderate inflammatory pain",
    ],
    storage: "Shake well before use. Store in a cool, dry place away from direct sunlight.",
    ingredientsPending: true,
  },
  {
    slug: "anamol-sp-tablets",
    name: "ANAMOL-SP Tablets",
    subtitle: "Aceclofenac, Paracetamol & Serratiopeptidase Tablets",
    division: "Allopathic",
    form: "Tablet",
    category: "Pain & Fever Care",
    packing: "10 × 10 Tablets (Alu-Alu)",
    image: "/images/products/anamol-sp-tablets.webp",
    shortComposition: "Aceclofenac 100 mg, Paracetamol 325 mg & Serratiopeptidase 15 mg",
    ingredients: [
      { name: "Aceclofenac IP", strength: "100 mg" },
      { name: "Paracetamol IP", strength: "325 mg" },
      { name: "Serratiopeptidase", strength: "15 mg" },
    ],
    highlights: [
      "Triple-action formula targeting pain, fever, and tissue swelling",
      "Serratiopeptidase supports faster edema resolution",
      "Protective silver Alu-Alu blister pack",
    ],
    indications: [
      "Orthopedic trauma, sprains, and soft-tissue swelling",
      "Post-surgical inflammation and pain",
      "Osteoarthritis and rheumatoid flare-ups",
    ],
    storage: "Store in a cool, dry place below 25°C. Protect from light and moisture.",
    featured: true,
  },
  {
    slug: "calci-k27-softgel",
    name: "Calci K27 Softgel Capsules",
    subtitle: "Calcium, Vitamin D3, Omega-3 & Vitamin K2-7 Softgels",
    division: "Nutraceutical",
    form: "Capsule",
    category: "Bone & Calcium Health",
    packing: "10 × 1 × 10 Softgel Capsules",
    image: "/images/products/calci-k27-softgel.webp",
    shortComposition:
      "Calcium Citrate, Cholecalciferol, Omega-3 Fatty Acid, Vitamin K2-7, Cyanocobalamin, Boron & Folic Acid",
    ingredients: [
      { name: "Calcium Citrate" },
      { name: "Cholecalciferol (Vitamin D3)" },
      { name: "Omega-3 Fatty Acid" },
      { name: "Vitamin K2-7" },
      { name: "Cyanocobalamin (Vitamin B12)" },
      { name: "Boron" },
      { name: "Folic Acid" },
    ],
    highlights: [
      "High-absorption Calcium Citrate paired with Vitamin D3 & K2-7",
      "Dual-tone softgel matrix for superior bioavailability",
      "Supports bone mineral density and joint flexibility",
    ],
    indications: [
      "Calcium and Vitamin D3 deficiency",
      "Bone mineralization and osteoporosis support",
      "Post-fracture recovery and adult bone strength",
    ],
    storage: "Store in a cool, dry & dark place below 25°C. Nutraceutical for adults use.",
    featured: true,
    ingredientsPending: true,
  },
  {
    slug: "ceffi-of-tablets",
    name: "CEFFI-OF Tablets",
    subtitle: "Cefixime & Ofloxacin Tablets",
    division: "Allopathic",
    form: "Tablet",
    category: "Antibiotic & Anti-Infective",
    packing: "10 × 10 Tablets",
    image: "/images/products/ceffi-of-tablets.webp",
    shortComposition: "Cefixime 200 mg & Ofloxacin 200 mg",
    ingredients: [
      { name: "Cefixime (as trihydrate)", strength: "200 mg" },
      { name: "Ofloxacin IP", strength: "200 mg" },
    ],
    highlights: ["Prescription medicine", "Silver blister packaging"],
    indications: [],
    storage: "Store in a cool, dry place. Protect from direct light and moisture.",
  },
  {
    slug: "cefidox-1-5g-injection",
    name: "Cefidox 1.5g Injection",
    subtitle: "Cefoperazone & Sulbactam for Injection (IM/IV)",
    division: "Allopathic",
    form: "Injection",
    category: "Antibiotic & Anti-Infective",
    packing: "1.5 g Sterile Vial + Diluent Water",
    image: "/images/products/cefidox-1-5g-injection.webp",
    shortComposition: "Cefoperazone & Sulbactam for Injection 1.5 g",
    ingredients: [
      { name: "Cefoperazone Sodium", strength: "As per 1.5g vial" },
      { name: "Sulbactam Sodium", strength: "As per 1.5g vial" },
    ],
    highlights: [
      "Broad-spectrum beta-lactamase inhibitor combination",
      "Supplied with sterile water for injection",
      "For IM / IV clinical administration under medical supervision",
    ],
    indications: [
      "Respiratory tract and urinary tract infections",
      "Intra-abdominal and skin/soft-tissue bacterial infections",
    ],
    storage: "Store below 25°C. Reconstitute prior to administration as directed by physician.",
    ingredientsPending: true,
  },
  {
    slug: "cefidox-200-tablets",
    name: "CEFIDOX-200 Dispersible Tablets",
    subtitle: "Cefpodoxime Dispersible Tablets",
    division: "Allopathic",
    form: "Tablet",
    category: "Antibiotic & Anti-Infective",
    packing: "10 × 10 Tablets",
    image: "/images/products/cefidox-200-tablets.webp",
    shortComposition: "Cefpodoxime 200 mg (as cefpodoxime proxetil)",
    ingredients: [
      { name: "Cefpodoxime (as cefpodoxime proxetil IP)", strength: "200 mg" },
    ],
    highlights: ["Prescription medicine", "Silver blister packaging"],
    indications: [],
    storage: "Store in a cool, dry place. Protect from direct light and moisture.",
  },
  {
    slug: "gasozyl-plus-syrup",
    name: "Gasozyl Plus Syrup",
    subtitle: "Herbal Digestive & Gastric Relief Syrup",
    division: "Herbal",
    form: "Syrup",
    category: "Digestive & Gastric Care",
    packing: "200 ml Bottle (Orange & Mix Fruit Flavour)",
    image: "/images/products/gasozyl-plus-syrup.webp",
    shortComposition: "Ayurvedic Herbal Blend for Gastric Troubles & Indigestion",
    ingredients: [
      { name: "Herbal Carminative & Antacid Botanicals", strength: "Detailed sheet pending" },
    ],
    highlights: [
      "Pleasant Orange & Mix Fruit flavour for high patient compliance",
      "Quick relief from acidity, bloating, and indigestion",
      "Gentle Ayurvedic formulation for daily digestive comfort",
    ],
    indications: [
      "Gastric discomfort, flatulence, and hyperacidity",
      "Sluggish digestion and post-meal heaviness",
    ],
    storage: "Shake well before use. Store in a cool, dry place.",
    ingredientsPending: true,
  },
  {
    slug: "gd-rex-syrup",
    name: "GD-REX Cough Syrup",
    subtitle: "Dextromethorphan, Phenylephrine & Chlorpheniramine Syrup",
    division: "Allopathic",
    form: "Syrup",
    category: "Cough & Respiratory",
    packing: "100 ml Bottle",
    image: "/images/products/gd-rex-syrup.webp",
    shortComposition:
      "Dextromethorphan Hydrobromide, Phenylephrine Hydrochloride & Chlorpheniramine Maleate",
    ingredients: [
      { name: "Dextromethorphan Hydrobromide IP", strength: "15 mg (brochure ref)" },
      { name: "Phenylephrine Hydrochloride IP", strength: "5 mg (brochure ref)" },
      { name: "Chlorpheniramine Maleate IP", strength: "4 mg (brochure ref)" },
    ],
    highlights: [
      "Targeted relief for dry cough and allergic throat irritation",
      "Combines cough suppressant, decongestant, and antihistamine",
      "Tamper-evident sealed 100 ml amber bottle",
    ],
    indications: [
      "Non-productive dry cough",
      "Allergic cough and nasal congestion",
    ],
    storage: "Store in a cool, dark & dry place. Shake well before use.",
    featured: true,
  },
  {
    slug: "gd-rex-sugar-free-syrup",
    name: "GD-REX Sugar-Free Syrup",
    subtitle: "100% Sugar-Free Dry & Allergic Cough Syrup",
    division: "Allopathic",
    form: "Syrup",
    category: "Cough & Respiratory",
    packing: "100 ml Bottle (100% Sugar Free)",
    image: "/images/products/gd-rex-sugar-free-syrup.webp",
    shortComposition:
      "Dextromethorphan Hydrobromide, Phenylephrine Hydrochloride & Chlorpheniramine Maleate (Sugar Free)",
    ingredients: [
      { name: "Dextromethorphan Hydrobromide IP", strength: "15 mg (brochure ref)" },
      { name: "Phenylephrine Hydrochloride IP", strength: "5 mg (brochure ref)" },
      { name: "Chlorpheniramine Maleate IP", strength: "4 mg (brochure ref)" },
    ],
    highlights: [
      "100% Sugar-Free base suitable for diabetic & calorie-conscious patients",
      "Graduated 5 ml / 10 ml dosing cap included",
      "Rapid suppression of dry & allergic cough",
    ],
    indications: [
      "Dry & allergic cough in sugar-restricted patients",
      "Upper respiratory congestion and sneezing",
    ],
    storage: "Store in a cool, dry place away from direct light.",
  },
  {
    slug: "gynoset-forte-syrup",
    name: "Gynoset Forte Syrup",
    subtitle: "Ayurvedic Women's Health & Uterine Tonic",
    division: "Herbal",
    form: "Syrup",
    category: "Women's Health",
    packing: "300 ml Bottle (Mix Fruit Flavour)",
    image: "/images/products/gynoset-forte-syrup.webp",
    shortComposition: "Ayurvedic Proprietary Uterine & Women Wellness Formulation",
    ingredients: [
      { name: "Ayurvedic Uterine & Rejuvenating Herbs", strength: "Detailed sheet pending" },
    ],
    highlights: [
      "Complete women's health and vitality tonic",
      "Ayurvedic formulation with no known side effects",
      "Palatable Mix Fruit flavour in 300 ml family pack",
    ],
    indications: [
      "Gynecological wellness and menstrual cycle support",
      "General weakness, fatigue, and hormonal balance support",
    ],
    storage: "Shake well before use. Store in a cool, dry place.",
    featured: true,
    ingredientsPending: true,
  },
  {
    slug: "gynoset-forte-capsules",
    name: "Gynoset Forte Capsules",
    subtitle: "Ayurvedic Women's Health Capsules",
    division: "Herbal",
    form: "Capsule",
    category: "Women's Health",
    packing: "3 × 10 Capsules (Blister)",
    image: "/images/products/gynoset-forte-capsules.webp",
    shortComposition: "Ayurvedic Proprietary Women's Health & Rejuvenating Capsules",
    ingredients: [
      { name: "Ayurvedic Women Wellness Botanicals", strength: "Detailed sheet pending" },
    ],
    highlights: [
      "Convenient capsule dosage for consistent daily routine",
      "Safe herbal preparation with zero side effects",
      "3 × 10 blister pack for complete course compliance",
    ],
    indications: [
      "Menstrual discomfort and uterine health support",
      "Strength, stamina, and women's nutritional balance",
    ],
    storage: "Store in a cool, dry place away from moisture.",
    ingredientsPending: true,
  },
  {
    slug: "irrovit-plus-syrup",
    name: "Irrovit Plus Syrup",
    subtitle: "Sugar-Free Multivitamin, Multimineral & Antioxidant Syrup",
    division: "Nutraceutical",
    form: "Syrup",
    category: "Antioxidant & Multivitamin",
    packing: "200 ml Bottle (Mix Fruit Flavour)",
    image: "/images/products/irrovit-plus-syrup.webp",
    shortComposition: "Multivitamin, Multimineral with Antioxidants (Sugar Free)",
    ingredients: [
      { name: "Essential Multivitamins" },
      { name: "Essential Multiminerals" },
      { name: "Antioxidant Complex" },
    ],
    highlights: [
      "Sugar-Free nutraceutical formulation for adult wellness",
      "Refreshing Mix Fruit flavour",
      "Supports immunity, energy metabolism, and convalescence",
    ],
    indications: [
      "General debility, fatigue, and nutritional deficiency",
      "Post-illness recovery and daily micronutrient support",
    ],
    storage: "Store in a cool, dark & dry place. Shake well before use.",
    ingredientsPending: true,
  },
  {
    slug: "liveron-forte-syrup",
    name: "Liveron Forte Syrup",
    subtitle: "Silymarin, L-Ornithine-L-Aspartate & L-Glutathione Syrup",
    division: "Allopathic",
    form: "Syrup",
    category: "Liver Care",
    packing: "200 ml Bottle (Sugar Free)",
    image: "/images/products/liveron-forte-syrup.webp",
    shortComposition:
      "Silymarin, L-Ornithine-L-Aspartate, L-Glutathione with B-Complex & Multivitamin",
    ingredients: [
      { name: "Silymarin Extract" },
      { name: "L-Ornithine-L-Aspartate" },
      { name: "L-Glutathione" },
      { name: "Vitamin B-Complex & Multivitamins" },
    ],
    highlights: [
      "Comprehensive hepatoprotective & antioxidant synergy",
      "Sugar-Free base for broad clinical suitability",
      "Supports liver detoxification and hepatic enzyme balance",
    ],
    indications: [
      "Fatty liver and hepatic wellness management",
      "Drug-induced or metabolic liver stress",
    ],
    storage: "Store in a cool, dry place below 25°C. Shake well before use.",
    featured: true,
    ingredientsPending: true,
  },
  {
    slug: "liveron-syrup",
    name: "Liveron Syrup (Double Strength)",
    subtitle: "Ayurvedic Proprietary Syrup for Liver Disorders",
    division: "Herbal",
    form: "Syrup",
    category: "Liver Care",
    packing: "200 ml Bottle",
    image: "/images/products/liveron-syrup.webp",
    shortComposition: "Double Strength Ayurvedic Hepatoprotective Formulation",
    ingredients: [
      { name: "Ayurvedic Hepatoprotective & Digestive Herbs", strength: "Detailed sheet pending" },
    ],
    highlights: [
      "Double strength Ayurvedic liver corrective & protective tonic",
      "Promotes appetite and regulates hepatodigestive functions",
      "Ayurvedic, safe & effective daily support",
    ],
    indications: [
      "Loss of appetite and sluggish digestion",
      "Sluggish liver function and hepatobiliary support",
    ],
    storage: "Shake well before use. Store in a cool, dry place.",
    ingredientsPending: true,
  },
  {
    slug: "livozole-oz-suspension",
    name: "Livozole-OZ Oral Suspension",
    subtitle: "Levofloxacin & Ornidazole Oral Suspension",
    division: "Allopathic",
    form: "Syrup",
    category: "Antibiotic & Anti-Infective",
    packing: "60 ml Amber Bottle",
    image: "/images/products/livozole-oz-suspension.webp",
    shortComposition: "Levofloxacin & Ornidazole Oral Suspension",
    ingredients: [
      { name: "Levofloxacin IP", strength: "As per label claim" },
      { name: "Ornidazole IP", strength: "As per label claim" },
    ],
    highlights: [
      "Dual antibacterial and antiprotozoal suspension",
      "Pediatric-ready amber glass bottle to preserve potency",
      "Targets mixed aerobic and anaerobic GI infections",
    ],
    indications: [
      "Acute infectious diarrhea and dysentery",
      "Mixed bacterial and protozoal gastrointestinal infections",
    ],
    storage: "Shake well before use. Store below 25°C in a dry, dark place.",
    ingredientsPending: true,
  },
  {
    slug: "lycomin-v-9g-capsules",
    name: "Lycomin-V 9G Softgel Capsules",
    subtitle: "9G Herbal Extracts, Lycopene, Omega-3 & Multivitamin Softgels",
    division: "Nutraceutical",
    form: "Capsule",
    category: "Antioxidant & Multivitamin",
    packing: "10 × 1 × 10 Softgel Capsules",
    image: "/images/products/lycomin-v-9g-capsules.webp",
    shortComposition:
      "Lycopene, Omega-3, Ginkgo Biloba, Ginseng, Green Tea, Grape Seed, Garlic, Ginger, Green Coffee, Glycyrrhiza Glabra, Gulab Extract, Lactobacillus, Vitamins & Minerals",
    ingredients: [
      { name: "Lycopene & Natural Mixed Carotenoids" },
      { name: "Citrus Bioflavonoids & Lutein" },
      { name: "Omega-3 Fatty Acid" },
      { name: "Ginkgo Biloba & Ginseng" },
      { name: "Green Tea, Grape Seed & Green Coffee Extracts" },
      { name: "Garlic Powder, Ginger Root, Glycyrrhiza Glabra & Gulab Extracts" },
      { name: "Lactobacillus Acidophilus, Vitamins, Minerals & Amino Acids" },
    ],
    highlights: [
      "Powerhouse 9G botanical + antioxidant softgel formulation",
      "Comprehensive stamina, cellular immunity, and heart support",
      "Individually packed softgel strips for freshness",
    ],
    indications: [
      "Chronic fatigue, oxidative stress, and low stamina",
      "Immunity and holistic daily adult nutrition",
    ],
    storage: "Store in a cool, dry & dark place below 25°C.",
    featured: true,
    ingredientsPending: true,
  },
  {
    slug: "lycomin-v-syrup",
    name: "Lycomin-V Syrup",
    subtitle: "Lycopene with Antioxidants, Multivitamin & Multimineral Syrup",
    division: "Nutraceutical",
    form: "Syrup",
    category: "Antioxidant & Multivitamin",
    packing: "200 ml Bottle (No Added Sugar)",
    image: "/images/products/lycomin-v-syrup.webp",
    shortComposition: "Lycopene, Multivitamins, Multiminerals & Antioxidants (No Added Sugar)",
    ingredients: [
      { name: "Lycopene" },
      { name: "Multivitamin & Multimineral Complex" },
      { name: "Antioxidants" },
    ],
    highlights: [
      "No Added Sugar formulation for safer daily supplementation",
      "Rich antioxidant support with natural Lycopene",
      "Easy-to-absorb liquid format for adults & elderly",
    ],
    indications: [
      "Oxidative stress, general weakness, and fatigue",
      "Recovery support during convalescence",
    ],
    storage: "Store in a cool, dark place. Shake well before use.",
    ingredientsPending: true,
  },
  {
    slug: "mahashakti-capsules",
    name: "Mahashakti Capsules",
    subtitle: "Natural Health & Vitality Ayurvedic Capsules",
    division: "Herbal",
    form: "Capsule",
    category: "Vitality & Wellness",
    packing: "3 × 10 Capsules",
    image: "/images/products/mahashakti-capsules.webp",
    shortComposition: "100% Natural Ayurvedic Health & Strength Formulation (No Steroids)",
    ingredients: [
      { name: "100% Natural Ayurvedic Rasayana Herbs", strength: "Detailed sheet pending" },
    ],
    highlights: [
      "100% Natural Product — No Steroids, No Side Effects",
      "Formulated for natural strength, energy, and vitality",
      "Convenient 3 × 10 blister pack",
    ],
    indications: [
      "Physical fatigue, low stamina, and daily vigor support",
      "Natural restorative wellness tonic",
    ],
    storage: "Store in a cool, dry place away from direct sunlight.",
    ingredientsPending: true,
  },
  {
    slug: "mahashakti-churana",
    name: "Mahashakti Churana",
    subtitle: "Natural Health & Vitality Ayurvedic Churana",
    division: "Herbal",
    form: "Churana",
    category: "Vitality & Wellness",
    packing: "Sealed Jar + Carton",
    image: "/images/products/mahashakti-churana.webp",
    shortComposition: "100% Natural Ayurvedic Powder Formulation (No Steroids)",
    ingredients: [
      { name: "100% Natural Ayurvedic Vitality Botanicals", strength: "Detailed sheet pending" },
    ],
    highlights: [
      "100% Natural Product — No Steroids, Safe & Harmless",
      "Traditional fine herbal churana for strength & endurance",
      "Airtight jar inside protective outer carton",
    ],
    indications: [
      "General weakness, stamina restoration, and daily wellness",
    ],
    storage: "Keep jar tightly closed in a cool, dry place.",
    ingredientsPending: true,
  },
  {
    slug: "maxazyme-plus-syrup",
    name: "Maxazyme Plus Syrup",
    subtitle: "Digestive Enzymes Syrup Fortified with B-Complex & Minerals",
    division: "Allopathic",
    form: "Syrup",
    category: "Digestive & Gastric Care",
    packing: "200 ml Bottle (Pineapple Flavour)",
    image: "/images/products/maxazyme-plus-syrup.webp",
    shortComposition: "Digestive Enzymes Fortified with Vitamin B-Complex & Minerals",
    ingredients: [
      { name: "Digestive Enzyme Complex" },
      { name: "Vitamin B-Complex" },
      { name: "Essential Minerals" },
    ],
    highlights: [
      "Refreshing Pineapple flavour with calibrated dosing cap",
      "Breaks down carbohydrates and proteins effectively",
      "Enriched with B-Complex vitamins and minerals",
    ],
    indications: [
      "Indigestion, dyspepsia, and post-meal bloating",
      "Loss of appetite and enzyme insufficiency",
    ],
    storage: "Store in a cool, dark place below 25°C. Shake well before use.",
    ingredientsPending: true,
  },
  {
    slug: "nerobin-forte-injection",
    name: "Nerobin-Forte Injection",
    subtitle: "Methylcobalamin, Pyridoxine HCl & Nicotinamide Injection",
    division: "Allopathic",
    form: "Injection",
    category: "Neuropathy & Nerve Care",
    packing: "10 × 1 × 2 ml Dispo Pack (With Syringe & Needle)",
    image: "/images/products/nerobin-forte-injection.webp",
    shortComposition:
      "Methylcobalamin, Pyridoxine Hydrochloride & Nicotinamide Injection",
    ingredients: [
      { name: "Methylcobalamin", strength: "2500 mcg (brochure ref)" },
      { name: "Pyridoxine Hydrochloride IP", strength: "100 mg (brochure ref)" },
      { name: "Nicotinamide IP", strength: "100 mg (brochure ref)" },
    ],
    highlights: [
      "Complete Dispo Pack with sterile disposable syringe & needle",
      "Amber ampoule protection for light-sensitive B12",
      "For IM / IV use under physician guidance",
    ],
    indications: [
      "Peripheral neuropathy and diabetic nerve pain",
      "Vitamin B12 deficiency and megaloblastic anemia support",
    ],
    storage: "Store in a cool, dark place below 25°C. Protect from light.",
  },
  {
    slug: "prime-dsr-capsules",
    name: "PRIME-DSR Capsules",
    subtitle:
      "Pantoprazole Gastro-resistant & Domperidone Prolonged-release Capsules IP",
    division: "Allopathic",
    form: "Capsule",
    category: "Digestive & Gastric Care",
    packing: "10 × 10 Capsules",
    image: "/images/products/prime-dsr-capsules.webp",
    shortComposition:
      "Pantoprazole (gastro-resistant pellets) & Domperidone (prolonged-release pellets)",
    ingredients: [
      { name: "Pantoprazole (as pantoprazole sodium IP)" },
      { name: "Domperidone IP" },
    ],
    highlights: ["Prescription medicine", "Silver blister packaging"],
    indications: [],
    storage: "Store in a cool, dry place. Protect from light and moisture.",
    ingredientsPending: true,
  },
  {
    slug: "zeerex-cough-syrup",
    name: "Zeerex Cough Syrup",
    subtitle: "Herbal Cough Syrup with Tulsi, Mulethi & Honey",
    division: "Herbal",
    form: "Syrup",
    category: "Cough & Respiratory",
    packing: "110 ml Bottle",
    image: "/images/products/zeerex-cough-syrup.webp",
    shortComposition: "Herbal Cough Formulation with Tulsi, Mulethi & Honey",
    ingredients: [
      { name: "Tulsi Extract" },
      { name: "Mulethi (Yashtimadhu)" },
      { name: "Honey Base & Soothing Herbs" },
    ],
    highlights: [
      "Soothing non-drowsy herbal relief for cough & throat irritation",
      "Enriched with natural benefits of Tulsi, Mulethi & Honey",
      "Safe for everyday seasonal respiratory discomfort",
    ],
    indications: [
      "Cough, cold, bronchitis, and sore throat irritation",
      "Seasonal respiratory congestion",
    ],
    storage: "Shake well before use. Store in a cool, dry place.",
    featured: true,
    ingredientsPending: true,
  },
];

export const DOSAGE_FORMS: { label: string; value: DosageForm | "All" }[] = [
  { label: "All Forms", value: "All" },
  { label: "Syrups & Suspensions", value: "Syrup" },
  { label: "Tablets", value: "Tablet" },
  { label: "Capsules & Softgels", value: "Capsule" },
  { label: "Injections", value: "Injection" },
  { label: "Churana / Powder", value: "Churana" },
];

export const DIVISIONS: { label: string; value: ProductDivision | "All" }[] = [
  { label: "All Divisions", value: "All" },
  { label: "Allopathic", value: "Allopathic" },
  { label: "Herbal & Ayurvedic", value: "Herbal" },
  { label: "Nutraceutical", value: "Nutraceutical" },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
