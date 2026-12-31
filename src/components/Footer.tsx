import type { Category, PolicyKey } from '../types/store';

interface FooterProps {
  onSelectCategory: (category: Category) => void;
  onOpenPolicy: (policy: PolicyKey) => void;
}

export function Footer({ onSelectCategory, onOpenPolicy }: FooterProps) {
  return (
    <footer className="border-t border-[#E5DEC9] bg-[#FAF7F2] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#top" className="font-display text-2xl font-medium text-[#1E1B18]">
              Nairah
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5C554D]">
              Small-batch pantry staples, single-origin spices, and unrefined sweets packed in glass
              from Kochi, Kerala. Inquiries answered Monday to Saturday, 10 AM–6 PM IST.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-medium tracking-[0.08em] uppercase text-[#5C554D]">
              Shop
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#1E1B18]">
              {(['Pantry', 'Spices', 'Sweets', 'Bundles'] as const).map((cat) => (
                <li key={cat}>
                  <a
                    href="#catalog"
                    onClick={() => onSelectCategory(cat)}
                    className="transition-colors hover:text-[#4A5D4E]"
                  >
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium tracking-[0.08em] uppercase text-[#5C554D]">
              Policies
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#1E1B18]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('shipping')}
                  className="text-left transition-colors hover:text-[#4A5D4E]"
                >
                  Shipping &amp; Dispatch
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('replacement')}
                  className="text-left transition-colors hover:text-[#4A5D4E]"
                >
                  Damaged / Leaked Replacement
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('returns')}
                  className="text-left transition-colors hover:text-[#4A5D4E]"
                >
                  Hygiene-Safe Food Returns
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#E5DEC9] pt-6 text-xs text-[#5C554D] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Nairah Foods. All rights reserved.</p>
          <p>Static storefront preview · WhatsApp inquiry ordering</p>
        </div>
      </div>
    </footer>
  );
}
