import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';
import { ProductImage } from './ProductImage';

interface HeroProps {
  onShopPantry: () => void;
  onExploreBundles: () => void;
}

const FRESHNESS_ITEMS = [
  { label: 'Dispatch window', value: '24–48 hrs' },
  { label: 'Complimentary shipping', value: 'Orders ₹1,800+' },
  { label: 'Packaging standard', value: 'Plastic-free glass' },
  { label: 'Harvest lots', value: 'Single-origin 2026' },
];

export function Hero({ onShopPantry, onExploreBundles }: HeroProps) {
  return (
    <section id="top" className="border-b border-[#E5DEC9]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial copy column */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="mb-4 text-xs tracking-[0.14em] uppercase text-[#4A5D4E]">
              Kochi · Small-batch pantry
            </p>
            <h1
              className="font-display text-[clamp(2.35rem,4.4vw,3.65rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#1E1B18]"
              style={{ textWrap: 'balance' }}
            >
              Pantry staples held close to harvest.
            </h1>
            <p className="mt-5 max-w-[44ch] text-[15px] leading-[1.68] text-[#5C554D] sm:text-base">
              Nairah sources cultured ghee, wild forest honey, shade-grown Idukki spices, and
              date-sweetened confections in small seasonal lots—sealed in glass within days of
              preparation.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onShopPantry}
                className="inline-flex h-12 items-center gap-2 rounded-sm bg-[#4A5D4E] px-6 text-sm font-medium text-[#FAF7F2] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#3B4B3E] focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span>Shop Pantry</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
              </button>

              <button
                type="button"
                onClick={onExploreBundles}
                className="inline-flex h-12 items-center rounded-sm border border-[#CFC6B0] px-6 text-sm font-medium text-[#1E1B18] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#4A5D4E] hover:bg-[#F3EEE5] focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Explore Bundles
              </button>
            </div>
          </div>

          {/* Dominant visual anchor */}
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#E5DEC9] bg-[#F3EEE5] lg:h-full">
              <ProductImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle="Nairah Small-Batch Pantry Collection"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Full-width delivery & freshness strip */}
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#E5DEC9] pt-7 sm:mt-12 md:grid-cols-4">
          {FRESHNESS_ITEMS.map((item) => (
            <div key={item.label} className="space-y-1">
              <dt className="text-xs text-[#5C554D]">{item.label}</dt>
              <dd className="text-sm font-medium text-[#1E1B18] tabular-nums">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
