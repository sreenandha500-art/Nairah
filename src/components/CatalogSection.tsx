import { useEffect, useRef, useState } from 'react';
import { Check, Eye, Plus, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  CATEGORIES,
  DIETARY_TAGS,
  formatCurrency,
} from '../data/products';
import type { Category, DietaryTag, Product, SortOption } from '../types/store';
import { ProductImage } from './ProductImage';

interface CatalogSectionProps {
  products: Product[];
  activeCategory: Category;
  selectedDietary: DietaryTag[];
  sortBy: SortOption;
  searchQuery: string;
  searchExpanded: boolean;
  onCategoryChange: (category: Category) => void;
  onToggleDietary: (tag: DietaryTag) => void;
  onSortChange: (sort: SortOption) => void;
  onSearchChange: (value: string) => void;
  onSearchExpandedChange: (expanded: boolean) => void;
  onResetFilters: () => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function CatalogSection({
  products,
  activeCategory,
  selectedDietary,
  sortBy,
  searchQuery,
  searchExpanded,
  onCategoryChange,
  onToggleDietary,
  onSortChange,
  onSearchChange,
  onSearchExpandedChange,
  onResetFilters,
  onQuickView,
  onAddToCart,
}: CatalogSectionProps) {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchExpanded && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchExpanded]);

  const hasActiveFilters =
    activeCategory !== 'All' || selectedDietary.length > 0 || searchQuery.trim().length > 0;

  const handleAdd = (product: Product) => {
    onAddToCart(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 1200);
  };

  return (
    <section id="catalog" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs tracking-[0.12em] uppercase text-[#4A5D4E]">Seasonal catalog</p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.015em] text-[#1E1B18] sm:text-[2.25rem]">
              From our current harvest
            </h2>
          </div>

          <div className="flex items-center gap-4 text-sm text-[#5C554D] tabular-nums">
            <span>
              {products.length} {products.length === 1 ? 'item' : 'items'} shown
            </span>
            {hasActiveFilters && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="font-medium text-[#4A5D4E] underline underline-offset-4 transition-colors hover:text-[#1E1B18]"
                >
                  Clear filters
                </button>
              </>
            )}
          </div>
        </div>

        {/* Interactive Filter & Sort Toolbar */}
        <div className="mt-8 space-y-5 border-y border-[#E5DEC9] py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Category segmented control */}
            <div
              role="tablist"
              aria-label="Filter by category"
              className="flex flex-wrap items-center gap-1 rounded-sm bg-[#F3EEE5] p-1"
            >
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onCategoryChange(category)}
                    className={`rounded-sm px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 ${
                      active
                        ? 'bg-[#FFFFFF] text-[#1E1B18] shadow-[0_1px_2px_rgba(30,27,24,0.06)]'
                        : 'text-[#5C554D] hover:text-[#1E1B18]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Search toggle & sort dropdown */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSearchExpandedChange(!searchExpanded)}
                aria-expanded={searchExpanded}
                className="inline-flex h-10 items-center gap-2 rounded-sm border border-[#E5DEC9] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#1E1B18] whitespace-nowrap shrink-0 transition-colors hover:border-[#4A5D4E]"
              >
                <Search className="h-3.5 w-3.5 text-[#5C554D]" strokeWidth={1.7} />
                <span>{searchExpanded ? 'Hide search' : 'Search'}</span>
              </button>

              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#5C554D]" strokeWidth={1.7} />
                <label htmlFor="catalog-sort" className="sr-only">
                  Sort products
                </label>
                <select
                  id="catalog-sort"
                  value={sortBy}
                  onChange={(e) => onSortChange(e.target.value as SortOption)}
                  className="h-10 rounded-sm border border-[#E5DEC9] bg-[#FFFFFF] px-3 text-xs font-medium text-[#1E1B18] transition-colors hover:border-[#4A5D4E] focus-visible:outline-2 focus-visible:outline-offset-1"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Expandable Search Input */}
          {searchExpanded && (
            <div className="relative max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C554D]"
                strokeWidth={1.7}
              />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by ingredient, origin, or item name..."
                aria-label="Search catalog"
                className="h-11 w-full rounded-sm border border-[#E5DEC9] bg-[#FFFFFF] pr-10 pl-10 text-sm text-[#1E1B18] placeholder:text-[#8A8277] transition-colors focus:border-[#4A5D4E] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#5C554D] hover:bg-[#F3EEE5] hover:text-[#1E1B18]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          )}

          {/* Dietary tag filter buttons */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="mr-1 text-xs text-[#5C554D]">Dietary:</span>
            {DIETARY_TAGS.map((tag) => {
              const selected = selectedDietary.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onToggleDietary(tag)}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-sm border px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    selected
                      ? 'border-[#4A5D4E] bg-[#4A5D4E] text-[#FAF7F2]'
                      : 'border-[#E5DEC9] bg-transparent text-[#5C554D] hover:border-[#4A5D4E] hover:text-[#1E1B18]'
                  }`}
                >
                  {selected && <Check className="h-3 w-3" strokeWidth={2.2} />}
                  <span>{tag}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="mt-12 rounded-sm border border-[#E5DEC9] bg-[#F3EEE5]/60 px-6 py-16 text-center">
            <h3 className="font-display text-2xl font-medium text-[#1E1B18]">
              No matching jars in this view
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#5C554D]">
              Try removing a dietary filter or broadening your search term to explore the rest of
              our small-batch pantry.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 inline-flex h-11 items-center rounded-sm bg-[#4A5D4E] px-6 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#3B4B3E]"
            >
              Show all items
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => {
              const isAdded = recentlyAddedId === product.id;
              return (
                <article
                  key={product.id}
                  className="group flex flex-col border-b border-[#E5DEC9] pb-6 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* Uniform 4:3 image container */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#E5DEC9] bg-[#F3EEE5]">
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      aria-label={`Quick view ${product.name}`}
                      className="block h-full w-full text-left focus-visible:outline-2 focus-visible:-outline-offset-2"
                    >
                      <ProductImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackTitle={product.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="absolute right-3 bottom-3 inline-flex h-9 items-center gap-1.5 rounded-sm border border-[#E5DEC9] bg-[#FAF7F2]/95 px-3 text-xs font-medium text-[#1E1B18] opacity-100 backdrop-blur-xs transition-opacity duration-150 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100 hover:border-[#4A5D4E]"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#4A5D4E]" strokeWidth={1.7} />
                      <span>Quick view</span>
                    </button>
                  </div>

                  {/* Clean unboxed metadata row */}
                  <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[#5C554D]">
                    <div className="flex items-center gap-1.5 truncate">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{product.netWeight}</span>
                    </div>
                    {product.highlightNote && (
                      <span className="shrink-0 text-[#4A5D4E]">{product.highlightNote}</span>
                    )}
                  </div>

                  {/* Product Title & Price baseline */}
                  <div className="mt-2 flex items-baseline justify-between gap-3">
                    <h3 className="text-[17px] font-medium leading-snug text-[#1E1B18]">
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        className="text-left transition-colors hover:text-[#4A5D4E] focus-visible:outline-2 focus-visible:outline-offset-2"
                      >
                        {product.name}
                      </button>
                    </h3>
                    <span className="shrink-0 text-[15px] font-medium text-[#1E1B18] tabular-nums">
                      {formatCurrency(product.price)}
                    </span>
                  </div>

                  {/* Origin & Harvest Note */}
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C554D]">
                    {product.origin} · {product.harvestNote}
                  </p>

                  {/* Allergen / Storage line */}
                  <p className="mt-2 text-xs leading-relaxed text-[#6E675E]">
                    {product.allergenBadge}
                  </p>

                  {/* Quiet dietary text line */}
                  <p className="mt-1.5 text-xs text-[#4A5D4E]">
                    {product.dietaryTags.join(' · ')}
                  </p>

                  {/* Card Actions aligned on bottom edge */}
                  <div className="mt-auto flex items-center gap-2.5 pt-5">
                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className={`inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-sm px-4 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        isAdded
                          ? 'bg-[#3B4B3E] text-[#FAF7F2]'
                          : 'bg-[#4A5D4E] text-[#FAF7F2] hover:bg-[#3B4B3E]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                          <span>Added to Bag</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="inline-flex h-10 items-center justify-center rounded-sm border border-[#E5DEC9] px-3.5 text-xs font-medium text-[#1E1B18] whitespace-nowrap transition-colors hover:border-[#4A5D4E] hover:bg-[#F3EEE5] focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      Details
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
