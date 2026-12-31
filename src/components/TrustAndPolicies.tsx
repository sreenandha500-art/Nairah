import { ArrowUpRight } from 'lucide-react';
import { POLICIES, TRUST_PILLARS } from '../data/products';
import type { PolicyKey, Product } from '../types/store';

interface TrustAndPoliciesProps {
  products: Product[];
  onOpenPolicy: (policy: PolicyKey) => void;
}

export function TrustAndPolicies({ products, onOpenPolicy }: TrustAndPoliciesProps) {
  const policyList = Object.values(POLICIES);

  return (
    <section id="standards" className="border-t border-[#E5DEC9] bg-[#F3EEE5]/55 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Ingredient Transparency */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs tracking-[0.12em] uppercase text-[#4A5D4E]">
              Ingredient transparency
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.015em] text-[#1E1B18]">
              Nothing hidden behind a blend label.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C554D]">
              Every Nairah jar carries its harvest region, packing lot code, and complete
              ingredient breakdown—prepared in small runs so freshness never relies on synthetic
              stabilizers.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8">
            {TRUST_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="border-t border-[#CFC6B0] pt-5"
              >
                <span className="text-xs font-medium text-[#4A5D4E] tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="mt-2 font-display text-lg font-medium text-[#1E1B18]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C554D]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Storage & Shelf-Life Guidance */}
        <div className="mt-16 border-t border-[#E5DEC9] pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-2xl font-medium text-[#1E1B18]">
              Storage &amp; shelf-life guide
            </h3>
            <p className="text-xs text-[#5C554D]">
              Printed on every label · Keep away from stove steam
            </p>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#CFC6B0] text-xs text-[#5C554D]">
                  <th className="py-3 pr-4 font-medium">Item</th>
                  <th className="py-3 pr-4 font-medium">Shelf life</th>
                  <th className="py-3 pr-4 font-medium">Storage note</th>
                  <th className="py-3 font-medium">Lot code</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DEC9]">
                {products.map((product) => (
                  <tr key={product.id} className="align-top">
                    <td className="py-3.5 pr-4 font-medium text-[#1E1B18]">{product.name}</td>
                    <td className="py-3.5 pr-4 text-[#5C554D] whitespace-nowrap tabular-nums">
                      {product.shelfLife}
                    </td>
                    <td className="py-3.5 pr-4 text-[#5C554D]">{product.storageNote}</td>
                    <td className="py-3.5 text-xs text-[#5C554D] whitespace-nowrap tabular-nums">
                      {product.batchCode}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Policies Strip */}
        <div id="policies" className="mt-16 border-t border-[#E5DEC9] pt-12">
          <p className="text-xs tracking-[0.12em] uppercase text-[#4A5D4E]">Customer care</p>
          <h3 className="mt-2 font-display text-2xl font-medium text-[#1E1B18]">
            Shipping, replacements &amp; food safety
          </h3>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {policyList.map((policy) => (
              <button
                key={policy.key}
                type="button"
                onClick={() => onOpenPolicy(policy.key)}
                className="group flex flex-col justify-between rounded-sm border border-[#E5DEC9] bg-[#FAF7F2] p-6 text-left transition-colors duration-150 hover:border-[#4A5D4E] hover:bg-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-display text-lg font-medium text-[#1E1B18]">
                      {policy.title}
                    </h4>
                    <ArrowUpRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#4A5D4E] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.7}
                    />
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C554D]">
                    {policy.summary}
                  </p>
                </div>
                <span className="mt-5 text-xs font-medium text-[#4A5D4E] underline underline-offset-4">
                  Read policy
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
