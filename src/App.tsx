import { useEffect, useMemo, useState } from 'react';
import { CatalogSection } from './components/CatalogSection';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PolicyModal } from './components/PolicyModal';
import { ProductQuickView } from './components/ProductQuickView';
import { TrustAndPolicies } from './components/TrustAndPolicies';
import { POLICIES, PRODUCTS } from './data/products';
import type {
  CartItem,
  Category,
  DietaryTag,
  PolicyKey,
  Product,
  SortOption,
} from './types/store';

const CART_STORAGE_KEY = 'nairah_cart_v1';
const NOTE_STORAGE_KEY = 'nairah_gift_note_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartItem =>
        entry &&
        typeof entry.productId === 'string' &&
        typeof entry.quantity === 'number' &&
        entry.quantity > 0,
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [giftNote, setGiftNote] = useState<string>(() => {
    try {
      return localStorage.getItem(NOTE_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [selectedDietary, setSelectedDietary] = useState<DietaryTag[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchExpanded, setSearchExpanded] = useState(false);

  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(NOTE_STORAGE_KEY, giftNote);
    } catch {
      // Ignore storage errors
    }
  }, [giftNote]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (activeCategory !== 'All' && product.category !== activeCategory) {
        return false;
      }
      if (
        selectedDietary.length > 0 &&
        !selectedDietary.every((tag) => product.dietaryTags.includes(tag))
      ) {
        return false;
      }
      if (query) {
        const haystack = [
          product.name,
          product.category,
          product.origin,
          product.harvestNote,
          product.shortDescription,
          product.ingredients.join(' '),
          product.dietaryTags.join(' '),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else {
      sorted.sort((a, b) => a.featuredRank - b.featuredRank);
    }
    return sorted;
  }, [activeCategory, selectedDietary, sortBy, searchQuery]);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart],
  );

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 2600);
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategory = (category: Category) => {
    setActiveCategory(category);
    scrollToCatalog();
  };

  const handleOpenSearch = () => {
    setSearchExpanded(true);
    scrollToCatalog();
  };

  const handleToggleDietary = (tag: DietaryTag) => {
    setSelectedDietary((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    );
  };

  const handleResetFilters = () => {
    setActiveCategory('All');
    setSelectedDietary([]);
    setSearchQuery('');
    setSortBy('featured');
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item,
        );
      }
      return [...prev, { productId: product.id, quantity }];
    });
    showToast(`Added ${product.name} to bag`);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: Math.min(20, quantity) } : item,
      ),
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
    setGiftNote('');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1E1B18]">
      <Header
        cartCount={cartCount}
        onSelectCategory={handleSelectCategory}
        onOpenSearch={handleOpenSearch}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <Hero
          onShopPantry={() => handleSelectCategory('Pantry')}
          onExploreBundles={() => handleSelectCategory('Bundles')}
        />

        <CatalogSection
          products={filteredProducts}
          activeCategory={activeCategory}
          selectedDietary={selectedDietary}
          sortBy={sortBy}
          searchQuery={searchQuery}
          searchExpanded={searchExpanded}
          onCategoryChange={setActiveCategory}
          onToggleDietary={handleToggleDietary}
          onSortChange={setSortBy}
          onSearchChange={setSearchQuery}
          onSearchExpandedChange={setSearchExpanded}
          onResetFilters={handleResetFilters}
          onQuickView={setQuickViewProduct}
          onAddToCart={(product) => handleAddToCart(product, 1)}
        />

        <TrustAndPolicies products={PRODUCTS} onOpenPolicy={setActivePolicy} />
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenPolicy={setActivePolicy}
      />

      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        products={PRODUCTS}
        giftNote={giftNote}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onGiftNoteChange={setGiftNote}
        onClearCart={handleClearCart}
      />

      <PolicyModal
        policy={activePolicy ? POLICIES[activePolicy] : null}
        onClose={() => setActivePolicy(null)}
      />

      {/* Quiet toast notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-4 rounded-sm border border-[#3B4B3E] bg-[#1E1B18] px-4 py-2.5 text-xs text-[#FAF7F2] shadow-lg"
        >
          <span className="whitespace-nowrap">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="whitespace-nowrap font-medium text-[#E5DEC9] underline underline-offset-4 hover:text-[#FFFFFF]"
          >
            View bag
          </button>
        </div>
      )}
    </div>
  );
}
