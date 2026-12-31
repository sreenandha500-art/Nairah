import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import type { Category } from '../types/store';

interface HeaderProps {
  cartCount: number;
  onSelectCategory: (category: Category) => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
}

const NAV_ITEMS: { label: string; category?: Exclude<Category, 'All'>; href: string }[] = [
  { label: 'Pantry', category: 'Pantry', href: '#catalog' },
  { label: 'Spices', category: 'Spices', href: '#catalog' },
  { label: 'Sweets', category: 'Sweets', href: '#catalog' },
  { label: 'Bundles', category: 'Bundles', href: '#catalog' },
  { label: 'Standards', href: '#standards' },
];

export function Header({
  cartCount,
  onSelectCategory,
  onOpenSearch,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    setMobileMenuOpen(false);
    if (item.category) {
      onSelectCategory(item.category);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DEC9] bg-[#FAF7F2]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          onClick={() => onSelectCategory('All')}
          className="font-display text-2xl font-medium tracking-tight text-[#1E1B18] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Nairah
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-normal text-[#5C554D]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => handleNavClick(item)}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1E1B18] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#4A5D4E] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Search trigger and Cart action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search products"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#1E1B18] transition-colors duration-150 hover:bg-[#F3EEE5] focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open cart drawer with ${cartCount} item${cartCount === 1 ? '' : 's'}`}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#E5DEC9] bg-[#FFFFFF] px-4 text-sm font-medium text-[#1E1B18] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#4A5D4E] hover:bg-[#F3EEE5] focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <ShoppingBag className="h-4 w-4 text-[#4A5D4E]" strokeWidth={1.7} />
            <span className="tabular-nums">Bag ({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#1E1B18] transition-colors duration-150 hover:bg-[#F3EEE5] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.6} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E5DEC9] bg-[#FAF7F2] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#E5DEC9]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => handleNavClick(item)}
                className="py-3 text-base text-[#1E1B18] transition-colors hover:text-[#4A5D4E]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
