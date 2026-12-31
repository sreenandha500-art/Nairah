export type Category = 'All' | 'Pantry' | 'Spices' | 'Sweets' | 'Bundles';

export type DietaryTag = 'Vegan' | 'Gluten-Free' | 'No Refined Sugar';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export type PolicyKey = 'shipping' | 'replacement' | 'returns';

export interface Product {
  id: string;
  name: string;
  category: Exclude<Category, 'All'>;
  price: number;
  netWeight: string;
  unitMeasure: string;
  origin: string;
  harvestNote: string;
  allergenBadge: string;
  storageNote: string;
  dietaryTags: DietaryTag[];
  shortDescription: string;
  ingredients: string[];
  shelfLife: string;
  servingIdea: string;
  batchCode: string;
  gstPercent: number;
  featuredRank: number;
  image: string;
  imageAlt: string;
  highlightNote?: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface PolicyContent {
  key: PolicyKey;
  title: string;
  summary: string;
  effectiveNote: string;
  sections: {
    heading: string;
    points: string[];
  }[];
}
