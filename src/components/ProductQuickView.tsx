import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { formatCurrency } from '../data/products';
import type { Product } from '../types/store';
import { ProductImage } from './ProductImage';

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductQuickView({
  product,
  onClose,
  onAddToCart,
}: ProductQuickViewProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close product details"
        onClick={onClose}
        className="fixed inset-0 bg-[#1E1B18]/45 backdrop-blur-[2px]"
      />

      {/* Modal surface */}
      <div className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-sm border border-[#E5DEC9] bg-[#FAF7F2] shadow-xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DEC9] bg-[#FAF7F2]/95 text-[#1E1B18] transition-colors hover:border-[#4A5D4E] hover:bg-[#F3EEE5]"
        >
          <X className="h-4 w-4" strokeWidth={1.8} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left: Product Photo */}
          <div className="bg-[#F3EEE5] md:col-span-6">
            <div className="aspect-[4/3] w-full md:aspect-auto md:h-full">
              <ProductImage
                src={product.image}
                alt={product.imageAlt}
                fallbackTitle={product.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right: Contiguous Purchase & Specification Module */}
          <div className="flex flex-col p-6 sm:p-8 md:col-span-6">
            <p className="text-xs text-[#5C554D]">
              {product.category} · <span className="tabular-nums">{product.netWeight}</span> ·{' '}
              {product.unitMeasure}
            </p>

            <h2
              id="quickview-title"
              className="mt-2 font-display text-2xl font-medium leading-tight text-[#1E1B18] sm:text-3xl"
            >
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-2.5">
              <span className="text-xl font-medium text-[#1E1B18] tabular-nums">
                {formatCurrency(product.price)}
              </span>
              <span className="text-xs text-[#5C554D] tabular-nums">
                Incl. {product.gstPercent}% est. GST
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#5C554D]">
              {product.shortDescription}
            </p>

            <p className="mt-3 text-xs text-[#4A5D4E]">
              {product.dietaryTags.join(' · ')}
            </p>

            {/* Detailed specs separated by hairlines */}
            <dl className="mt-6 space-y-4 border-t border-[#E5DEC9] pt-5 text-sm">
              <div>
                <dt className="text-xs font-medium text-[#1E1B18]">Ingredients</dt>
                <dd className="mt-1 text-xs leading-relaxed text-[#5C554D]">
                  {product.ingredients.join(', ')}
                </dd>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-[#E5DEC9] pt-4">
                <div>
                  <dt className="text-xs font-medium text-[#1E1B18]">Origin &amp; harvest</dt>
                  <dd className="mt-1 text-xs leading-relaxed text-[#5C554D]">
                    {product.origin}
                    <br />
                    {product.harvestNote}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#1E1B18]">Shelf life</dt>
                  <dd className="mt-1 text-xs leading-relaxed text-[#5C554D] tabular-nums">
                    {product.shelfLife}
                    <br />
                    Lot {product.batchCode}
                  </dd>
                </div>
              </div>

              <div className="border-t border-[#E5DEC9] pt-4">
                <dt className="text-xs font-medium text-[#1E1B18]">Serving idea</dt>
                <dd className="mt-1 text-xs leading-relaxed text-[#5C554D]">
                  {product.servingIdea}
                </dd>
              </div>

              <div className="border-t border-[#E5DEC9] pt-4">
                <dt className="text-xs font-medium text-[#1E1B18]">Allergen &amp; storage</dt>
                <dd className="mt-1 text-xs leading-relaxed text-[#5C554D]">
                  {product.allergenBadge}. {product.storageNote}
                </dd>
              </div>
            </dl>

            {/* Quantity & Add CTA */}
            <div className="mt-7 flex items-center gap-3 border-t border-[#E5DEC9] pt-5">
              <div className="inline-flex h-11 items-center rounded-sm border border-[#E5DEC9] bg-[#FFFFFF]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-full w-10 items-center justify-center text-[#1E1B18] transition-colors hover:bg-[#F3EEE5]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-medium text-[#1E1B18] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-full w-10 items-center justify-center text-[#1E1B18] transition-colors hover:bg-[#F3EEE5]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, quantity);
                  onClose();
                }}
                className="inline-flex h-11 flex-1 items-center justify-center rounded-sm bg-[#4A5D4E] px-5 text-sm font-medium text-[#FAF7F2] whitespace-nowrap transition-colors hover:bg-[#3B4B3E] focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Add to Cart · {formatCurrency(product.price * quantity)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
