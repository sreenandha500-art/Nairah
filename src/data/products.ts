import heroPantryImg from '../assets/images/hero_nairah_pantry_1798705397269.jpg';
import bilonaGheeImg from '../assets/images/pantry_bilona_ghee_1798705397511.jpg';
import forestHoneyImg from '../assets/images/pantry_forest_honey_1798705399326.jpg';
import idukkiCardamomImg from '../assets/images/spice_idukki_cardamom_1798705400045.jpg';
import malabarPepperImg from '../assets/images/spice_malabar_pepper_1798705400346.jpg';
import pistachioBitesImg from '../assets/images/sweets_pistachio_bites_1798705399580.jpg';
import type { Category, DietaryTag, PolicyContent, PolicyKey, Product } from '../types/store';

export const HERO_IMAGE = {
  src: heroPantryImg,
  alt: 'Nairah small-batch pantry table with golden cultured ghee, amber jar of green cardamom pods, dark glass bottle of cold-pressed oil, stoneware bowl of spices, and linen cloth',
};

export const FREE_SHIPPING_THRESHOLD = 1800;
export const STANDARD_SHIPPING_FEE = 110;
export const GST_ESTIMATE_RATE = 0.05;

export const CATEGORIES: Category[] = ['All', 'Pantry', 'Spices', 'Sweets', 'Bundles'];

export const DIETARY_TAGS: DietaryTag[] = ['Vegan', 'Gluten-Free', 'No Refined Sugar'];

export const PRODUCTS: Product[] = [
  {
    id: 'bilona-ghee-250',
    name: 'Cultured A2 Bilona Ghee',
    category: 'Pantry',
    price: 890,
    netWeight: '250 ml',
    unitMeasure: 'Glass jar',
    origin: 'Thrissur, Kerala',
    harvestNote: 'Autumn pasture milk · Churned Nov 2026',
    allergenBadge: 'Contains dairy · Lactose trace-free',
    storageNote: 'Keep sealed in a cool, dry cupboard. Use a dry spoon.',
    dietaryTags: ['Gluten-Free', 'No Refined Sugar'],
    shortDescription:
      'Slow-simmered over gentle heat from hand-churned cultured curd for a deeply nutty aroma and rich, granular finish.',
    ingredients: ['Cultured A2 Gir cow milk butterfat (100%)'],
    shelfLife: '9 months from packing',
    servingIdea:
      'Spoon warm over steamed matta rice, toasted sourdough, or freshly ground dal just before serving.',
    batchCode: 'NRH-BG-1126',
    gstPercent: 5,
    featuredRank: 1,
    image: bilonaGheeImg,
    imageAlt: 'Clear glass jar of golden granular cultured bilona ghee with brushed brass lid and tasting spoon on travertine',
    highlightNote: 'Small batch',
  },
  {
    id: 'forest-honey-350',
    name: 'Raw Forest Multifloral Honey',
    category: 'Pantry',
    price: 640,
    netWeight: '350 g',
    unitMeasure: 'Glass jar',
    origin: 'Wayanad, Western Ghats',
    harvestNote: 'Post-monsoon single harvest · Oct 2026',
    allergenBadge: 'Raw & unheated · Not for infants under 1 yr',
    storageNote: 'Store away from direct sunlight. Natural crystallization is normal.',
    dietaryTags: ['Gluten-Free', 'No Refined Sugar'],
    shortDescription:
      'Unfiltered dark amber honey gathered from wild forest blossoms, preserving delicate floral acidity and natural pollen.',
    ingredients: ['Raw, unheated multifloral forest honey (100%)'],
    shelfLife: '24 months from harvest',
    servingIdea:
      'Drizzle over Greek yogurt with toasted walnuts, or stir into warm ginger tea once off the boil.',
    batchCode: 'NRH-FH-1026',
    gstPercent: 5,
    featuredRank: 2,
    image: forestHoneyImg,
    imageAlt: 'Deep amber raw forest honey in thick glass jar with olivewood honey dipper on pale limestone',
  },
  {
    id: 'idukki-cardamom-60',
    name: 'Idukki Green Cardamom Pods',
    category: 'Spices',
    price: 480,
    netWeight: '60 g',
    unitMeasure: 'Corked glass jar',
    origin: 'Vandanmedu, Idukki',
    harvestNote: '8 mm+ bold grade · Hand-picked Sep 2026',
    allergenBadge: 'Packed in a tree-nut-free facility',
    storageNote: 'Seal tightly after each use to lock in volatile essential oils.',
    dietaryTags: ['Vegan', 'Gluten-Free', 'No Refined Sugar'],
    shortDescription:
      'High-elevation shade-grown pods cured slowly in small lots so every seed bursts with sweet eucalyptus and bright citrus notes.',
    ingredients: ['Whole green cardamom pods (Elettaria cardamomum, 100%)'],
    shelfLife: '12 months whole',
    servingIdea:
      'Lightly crack two pods in a mortar and steep in morning black coffee, oat milk chai, or roasted pear syrup.',
    batchCode: 'NRH-IC-0926',
    gstPercent: 5,
    featuredRank: 3,
    image: idukkiCardamomImg,
    imageAlt: 'Plump green Idukki cardamom pods in a corked glass spice jar beside a ceramic saucer',
    highlightNote: 'New harvest',
  },
  {
    id: 'tellicherry-pepper-100',
    name: 'Tellicherry Black Peppercorns',
    category: 'Spices',
    price: 390,
    netWeight: '100 g',
    unitMeasure: 'Smoked glass jar',
    origin: 'Thalassery, Malabar',
    harvestNote: 'Vine-ripened TGSEB · Sun-dried Oct 2026',
    allergenBadge: 'Single-ingredient spice · Allergen-free',
    storageNote: 'Store in the smoked jar away from stove steam and heat.',
    dietaryTags: ['Vegan', 'Gluten-Free', 'No Refined Sugar'],
    shortDescription:
      'Left on the vine until nearly amber before sun-drying, yielding large aromatic berries with layered warmth and pine sweetness.',
    ingredients: ['Whole Tellicherry Garbled Special Extra Bold black pepper (100%)'],
    shelfLife: '18 months whole',
    servingIdea:
      'Coarsely crack over buttered roast cabbage, ripe mango slices with sea salt, or slow-cooked tomato broth.',
    batchCode: 'NRH-TP-1026',
    gstPercent: 5,
    featuredRank: 4,
    image: malabarPepperImg,
    imageAlt: 'Whole dark Tellicherry black peppercorns in a stoneware bowl beside a smoked glass jar with wooden lid',
  },
  {
    id: 'pistachio-cardamom-ladoo-240',
    name: 'Pistachio & Saffron Date Ladoo',
    category: 'Sweets',
    price: 760,
    netWeight: '240 g',
    unitMeasure: '8 hand-rolled pieces',
    origin: 'Kochi Kitchen',
    harvestNote: 'Rolled fresh weekly · Zero refined sugar',
    allergenBadge: 'Contains tree nuts (pistachio, almond)',
    storageNote: 'Keep airtight in a cool room. Refrigerate in warm climates above 28°C.',
    dietaryTags: ['Vegan', 'Gluten-Free', 'No Refined Sugar'],
    shortDescription:
      'Velvety soft confections bound solely with Medjool dates, roasted Iranian pistachios, cracked green cardamom, and Pampore saffron.',
    ingredients: [
      'Medjool dates (46%)',
      'Roasted green pistachios (30%)',
      'Blanched almonds (18%)',
      'Cold-pressed coconut oil (3.5%)',
      'Idukki green cardamom (1.5%)',
      'Kashmiri saffron threads (1%)',
    ],
    shelfLife: '45 days sealed',
    servingIdea:
      'Serve alongside unsweetened cardamom coffee or dark roast oolong as an unhurried afternoon bite.',
    batchCode: 'NRH-PL-1226',
    gstPercent: 5,
    featuredRank: 5,
    image: pistachioBitesImg,
    imageAlt: 'Eight handcrafted pistachio cardamom date ladoos dusted with crushed pistachio and saffron threads on a cream ceramic plate',
    highlightNote: 'Weekly lot',
  },
  {
    id: 'heritage-pantry-bundle',
    name: 'The Nairah Pantry Starter Box',
    category: 'Bundles',
    price: 1920,
    netWeight: '760 g total',
    unitMeasure: '4-piece curated gift box',
    origin: 'Malabar & Western Ghats',
    harvestNote: 'Wrapped in unbleached linen & twine · Save ₹190',
    allergenBadge: 'Contains dairy (ghee jar). Nut-free box.',
    storageNote: 'Unpack jars into a cool pantry shelf away from moisture.',
    dietaryTags: ['Gluten-Free', 'No Refined Sugar'],
    shortDescription:
      'Our four foundational kitchen staples packed together for thoughtful housewarmings or resetting an everyday pantry shelf.',
    ingredients: [
      'Cultured A2 Bilona Ghee (250 ml)',
      'Raw Forest Multifloral Honey (350 g)',
      'Idukki Green Cardamom Pods (60 g)',
      'Tellicherry Black Peppercorns (100 g)',
    ],
    shelfLife: '9 to 24 months (per individual jar)',
    servingIdea:
      'Includes a handwritten linen gift card when you leave a note in your bag before inquiring.',
    batchCode: 'NRH-BX-1226',
    gstPercent: 5,
    featuredRank: 6,
    image: heroPantryImg,
    imageAlt: 'Curated Nairah Pantry Starter Box with golden ghee, green cardamom jar, amber oil bottle, and stoneware spice dish',
    highlightNote: 'Free shipping',
  },
];

export const TRUST_PILLARS = [
  {
    title: 'Single-Origin Sourcing',
    detail:
      'Every harvest traces directly to small family growers across Idukki, Wayanad, Thalassery, and Thrissur.',
  },
  {
    title: 'Zero Fillers or Refined Sugar',
    detail:
      'Full ingredient percentages printed on every jar—never palm oil, synthetic essence, or anti-caking powders.',
  },
  {
    title: 'Small-Batch Glass Packing',
    detail:
      'Sealed in recyclable amber and clear glass with food-safe brass, wood, or cork closures to preserve aroma.',
  },
];

export const POLICIES: Record<PolicyKey, PolicyContent> = {
  shipping: {
    key: 'shipping',
    title: 'Shipping & Freshness Dispatch',
    summary: 'Orders ship in cushioned, plastic-free corrugated wraps within 24–48 business hours.',
    effectiveNote: 'Updated December 2026',
    sections: [
      {
        heading: 'Dispatch Schedule & Rates',
        points: [
          'Orders placed Monday through Friday before 2:00 PM IST dispatch the next working day from our Kochi packing room.',
          'Complimentary standard shipping applies automatically on orders of ₹1,800 or more.',
          'Orders below ₹1,800 carry a flat ₹110 insulated glass shipping fee anywhere in India.',
        ],
      },
      {
        heading: 'Estimated Transit Times',
        points: [
          'Kerala & South India metros: 2–3 working days.',
          'Mumbai, Delhi NCR, Pune, Ahmedabad, Kolkata: 3–5 working days.',
          'Rest of India & non-metro pin codes: 5–7 working days.',
        ],
      },
      {
        heading: 'Climate-Safe Packing',
        points: [
          'All glass jars travel inside molded paper sleeves with double-walled kraft cartons to minimize shock and heat exposure.',
          'During peak summer months, fresh sweet batches (date ladoos) dispatch early in the week so parcels never sit over a weekend in transit.',
        ],
      },
    ],
  },
  replacement: {
    key: 'replacement',
    title: 'Damaged or Leaked Replacement',
    summary: 'If a jar arrives cracked, unsealed, or leaking, we replace it immediately at zero cost.',
    effectiveNote: 'Zero-hassle guarantee',
    sections: [
      {
        heading: 'How to Report Transit Damage',
        points: [
          'Please share 2 clear photos of the outer box and affected jar within 48 hours of delivery via WhatsApp or email.',
          'Keep the original packing materials until our team confirms your replacement shipment.',
        ],
      },
      {
        heading: 'Resolution Window',
        points: [
          'Verified damaged, leaked, or broken items are re-dispatched within 24 working hours at our expense.',
          'If a small-batch harvest has just sold out, you may choose either a full refund to your original source or a credit note valid for 12 months.',
        ],
      },
      {
        heading: 'Natural Variations (Not Damage)',
        points: [
          'Raw forest honey naturally crystallizes in cooler weather; placing the closed jar in warm water restores its pourable texture.',
          'Cultured bilona ghee softens to liquid above 28°C and solidifies into fine grains when cooled.',
        ],
      },
    ],
  },
  returns: {
    key: 'returns',
    title: 'Hygiene-Safe Food Returns',
    summary: 'To protect every customer’s safety, opened or unsealed consumable goods cannot be restocked.',
    effectiveNote: 'Food safety standard',
    sections: [
      {
        heading: 'Return Eligibility',
        points: [
          'Because Nairah products are perishable, small-batch foods with natural preservatives only, we cannot accept returns or exchanges on opened jars, broken tamper seals, or changed minds.',
          'Unopened, factory-sealed non-perishable gift boxes may be requested for return within 5 days of delivery if shipped back in original cushioned packaging.',
        ],
      },
      {
        heading: 'Incorrect Item or Quality Concern',
        points: [
          'If you ever receive the wrong item or notice an unusual aroma, texture, or seal discrepancy, stop using the product and contact us with the batch code stamped on the jar base.',
          'We inspect retained lot samples from the same batch code and provide a prompt replacement or refund.',
        ],
      },
      {
        heading: 'Cancellations Before Dispatch',
        points: [
          'Orders can be modified or cancelled at no charge before the shipping label is generated by replying to your WhatsApp inquiry confirmation.',
        ],
      },
    ],
  },
};

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
