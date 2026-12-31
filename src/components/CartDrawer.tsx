import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Minus,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  GST_ESTIMATE_RATE,
  STANDARD_SHIPPING_FEE,
  formatCurrency,
} from '../data/products';
import type { CartItem, Product } from '../types/store';
import { ProductImage } from './ProductImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  products: Product[];
  giftNote: string;
  onClose: () => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onGiftNoteChange: (note: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'bag' | 'summary' | 'confirmed';

export function CartDrawer({
  open,
  items,
  products,
  giftNote,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onGiftNoteChange,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryCity, setDeliveryCity] = useState('');
  const [copied, setCopied] = useState(false);
  const [inquiryRef, setInquiryRef] = useState('');

  useEffect(() => {
    if (!open) {
      setStep((prev) => (prev === 'confirmed' ? 'bag' : prev));
      return;
    }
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
  }, [open, onClose]);

  const detailedItems = useMemo(() => {
    return items
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        return { ...item, product };
      })
      .filter((entry): entry is { productId: string; quantity: number; product: Product } =>
        Boolean(entry),
      );
  }, [items, products]);

  const subtotal = useMemo(
    () => detailedItems.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0),
    [detailedItems],
  );

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const estimatedGstIncluded = Math.round(subtotal - subtotal / (1 + GST_ESTIMATE_RATE));
  const grandTotal = subtotal + shippingFee;

  const generateRef = () => {
    const num = Math.floor(1000 + Math.random() * 9000);
    return `NRH-${num}`;
  };

  const handleOpenSummary = () => {
    if (!inquiryRef) {
      setInquiryRef(generateRef());
    }
    setStep('summary');
  };

  const orderSummaryText = useMemo(() => {
    const refLine = inquiryRef ? `Ref: ${inquiryRef}` : 'Nairah Order Inquiry';
    const itemLines = detailedItems.map(
      ({ product, quantity }) =>
        `- ${product.name} (${product.netWeight}) × ${quantity} = ${formatCurrency(
          product.price * quantity,
        )}`,
    );

    const lines = [
      `Hello Nairah, I would like to place an order inquiry.`,
      refLine,
      '',
      ...itemLines,
      '',
      `Subtotal: ${formatCurrency(subtotal)}`,
      `Shipping: ${shippingFee === 0 ? 'Complimentary' : formatCurrency(shippingFee)}`,
      `Estimated GST (5% included): ${formatCurrency(estimatedGstIncluded)}`,
      `Estimated Total: ${formatCurrency(grandTotal)}`,
    ];

    if (customerName.trim()) {
      lines.push('', `Name: ${customerName.trim()}`);
    }
    if (customerPhone.trim()) {
      lines.push(`Phone: ${customerPhone.trim()}`);
    }
    if (deliveryCity.trim()) {
      lines.push(`City / PIN: ${deliveryCity.trim()}`);
    }
    if (giftNote.trim()) {
      lines.push(`Gift / Delivery Note: ${giftNote.trim()}`);
    }

    return lines.join('\n');
  }, [
    inquiryRef,
    detailedItems,
    subtotal,
    shippingFee,
    estimatedGstIncluded,
    grandTotal,
    customerName,
    customerPhone,
    deliveryCity,
    giftNote,
  ]);

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(orderSummaryText)}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(orderSummaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = orderSummaryText;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleConfirmInquiry = () => {
    const finalRef = inquiryRef || generateRef();
    setInquiryRef(finalRef);
    onClearCart();
    setStep('confirmed');
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close shopping bag"
        onClick={onClose}
        className="fixed inset-0 bg-[#1E1B18]/40 backdrop-blur-[2px]"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E5DEC9] bg-[#FAF7F2] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E5DEC9] px-6 py-4">
          <div className="flex items-center gap-3">
            {step === 'summary' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#1E1B18] transition-colors hover:bg-[#F3EEE5]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
              </button>
            )}
            <h2 className="font-display text-xl font-medium text-[#1E1B18]">
              {step === 'bag' && (
                <span>
                  Your Bag{' '}
                  <span className="font-sans text-sm font-normal text-[#5C554D] tabular-nums">
                    ({detailedItems.reduce((acc, i) => acc + i.quantity, 0)})
                  </span>
                </span>
              )}
              {step === 'summary' && 'Order Summary'}
              {step === 'confirmed' && 'Inquiry Ready'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart drawer"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#1E1B18] transition-colors hover:bg-[#F3EEE5]"
          >
            <X className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>

        {/* Body Content */}
        {step === 'confirmed' ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#4A5D4E] text-[#FAF7F2]">
              <Check className="h-6 w-6" strokeWidth={1.8} />
            </div>
            <h3 className="font-display text-2xl font-medium text-[#1E1B18]">
              Reference {inquiryRef} saved
            </h3>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#5C554D]">
              Your static order summary has been prepared with no online payment charged. Share the
              copied summary on WhatsApp to confirm batch availability and dispatch timing.
            </p>
            <div className="mt-7 flex w-full flex-col gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm bg-[#4A5D4E] px-5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#3B4B3E]"
              >
                <span>Open in WhatsApp</span>
                <ExternalLink className="h-4 w-4" strokeWidth={1.7} />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 w-full items-center justify-center rounded-sm border border-[#E5DEC9] px-5 text-sm font-medium text-[#1E1B18] transition-colors hover:bg-[#F3EEE5]"
              >
                Continue browsing
              </button>
            </div>
          </div>
        ) : detailedItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
            <h3 className="font-display text-2xl font-medium text-[#1E1B18]">
              Your bag is empty
            </h3>
            <p className="mt-2 max-w-xs text-sm text-[#5C554D]">
              Explore cultured ghee, forest honey, single-origin Idukki spices, and small-batch
              sweets.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex h-11 items-center rounded-sm bg-[#4A5D4E] px-6 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#3B4B3E]"
            >
              Browse catalog
            </button>
          </div>
        ) : step === 'bag' ? (
          <>
            {/* Free shipping progress strip */}
            <div className="border-b border-[#E5DEC9] bg-[#F3EEE5]/70 px-6 py-3.5">
              <div className="flex items-center justify-between text-xs text-[#1E1B18]">
                {remainingForFreeShipping > 0 ? (
                  <span>
                    Add <strong className="font-medium tabular-nums">{formatCurrency(remainingForFreeShipping)}</strong> more for free shipping
                  </span>
                ) : (
                  <span className="font-medium text-[#4A5D4E]">
                    Complimentary insulated glass shipping unlocked
                  </span>
                )}
                <span className="tabular-nums text-[#5C554D]">
                  {Math.round(shippingProgress)}%
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E5DEC9]">
                <div
                  className="h-full rounded-full bg-[#4A5D4E] transition-all duration-300"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            {/* Scrollable Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="divide-y divide-[#E5DEC9]">
                {detailedItems.map(({ product, quantity }) => (
                  <li key={product.id} className="flex gap-4 py-4">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-sm border border-[#E5DEC9] bg-[#F3EEE5]">
                      <ProductImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackTitle={product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-medium leading-snug text-[#1E1B18]">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="shrink-0 p-1 text-[#8A8277] transition-colors hover:text-[#1E1B18]"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.7} />
                        </button>
                      </div>

                      <p className="mt-0.5 text-xs text-[#5C554D] tabular-nums">
                        {product.netWeight} · {formatCurrency(product.price)} each
                      </p>

                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="inline-flex h-8 items-center rounded-sm border border-[#E5DEC9] bg-[#FFFFFF]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="flex h-full w-7 items-center justify-center text-[#1E1B18] hover:bg-[#F3EEE5]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-medium text-[#1E1B18] tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="flex h-full w-7 items-center justify-center text-[#1E1B18] hover:bg-[#F3EEE5]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="text-sm font-medium text-[#1E1B18] tabular-nums">
                          {formatCurrency(product.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Gift / Delivery note */}
              <div className="mt-4 border-t border-[#E5DEC9] pt-4">
                <label
                  htmlFor="cart-gift-note"
                  className="block text-xs font-medium text-[#1E1B18]"
                >
                  Gift card or delivery note (optional)
                </label>
                <textarea
                  id="cart-gift-note"
                  rows={2}
                  value={giftNote}
                  onChange={(e) => onGiftNoteChange(e.target.value)}
                  placeholder="Handwritten message, preferred delivery days, or gate instructions..."
                  className="mt-2 w-full rounded-sm border border-[#E5DEC9] bg-[#FFFFFF] px-3 py-2 text-xs leading-relaxed text-[#1E1B18] placeholder:text-[#8A8277] focus:border-[#4A5D4E] focus:outline-none"
                />
              </div>
            </div>

            {/* Footer Totals & Checkout CTA */}
            <div className="border-t border-[#E5DEC9] bg-[#FFFFFF] px-6 py-5">
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between text-[#5C554D]">
                  <dt>Subtotal</dt>
                  <dd className="tabular-nums text-[#1E1B18]">{formatCurrency(subtotal)}</dd>
                </div>
                <div className="flex justify-between text-[#5C554D]">
                  <dt>Insulated glass shipping</dt>
                  <dd className="tabular-nums text-[#1E1B18]">
                    {shippingFee === 0 ? 'Free' : formatCurrency(shippingFee)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-[#E5DEC9] pt-2.5 text-base font-medium text-[#1E1B18]">
                  <dt>Estimated total</dt>
                  <dd className="tabular-nums">{formatCurrency(grandTotal)}</dd>
                </div>
              </dl>

              <p className="mt-2 text-xs leading-relaxed text-[#6E675E] tabular-nums">
                Includes approx. {formatCurrency(estimatedGstIncluded)} GST (5% food rate). No
                online payment is collected on this static catalog.
              </p>

              <button
                type="button"
                onClick={handleOpenSummary}
                className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-sm bg-[#4A5D4E] px-5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#3B4B3E] focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Order Summary / WhatsApp Inquiry
              </button>
            </div>
          </>
        ) : (
          /* Step 2: Order Summary / WhatsApp Inquiry */
          <div className="flex flex-1 flex-col overflow-y-auto px-6 py-5">
            <p className="text-xs leading-relaxed text-[#5C554D]">
              This storefront runs without live payment gateways. Add optional delivery details
              below, then copy your formatted order summary or open it directly in WhatsApp.
            </p>

            <div className="mt-5 space-y-3">
              <div>
                <label htmlFor="inq-name" className="block text-xs font-medium text-[#1E1B18]">
                  Full name
                </label>
                <input
                  id="inq-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Meera Krishnan"
                  className="mt-1 h-10 w-full rounded-sm border border-[#E5DEC9] bg-[#FFFFFF] px-3 text-sm text-[#1E1B18] placeholder:text-[#8A8277] focus:border-[#4A5D4E] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="inq-phone" className="block text-xs font-medium text-[#1E1B18]">
                    WhatsApp number
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+91 98..."
                    className="mt-1 h-10 w-full rounded-sm border border-[#E5DEC9] bg-[#FFFFFF] px-3 text-sm text-[#1E1B18] placeholder:text-[#8A8277] tabular-nums focus:border-[#4A5D4E] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="inq-city" className="block text-xs font-medium text-[#1E1B18]">
                    City / PIN code
                  </label>
                  <input
                    id="inq-city"
                    type="text"
                    value={deliveryCity}
                    onChange={(e) => setDeliveryCity(e.target.value)}
                    placeholder="Kochi 682001"
                    className="mt-1 h-10 w-full rounded-sm border border-[#E5DEC9] bg-[#FFFFFF] px-3 text-sm text-[#1E1B18] placeholder:text-[#8A8277] focus:border-[#4A5D4E] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Formatted Order Summary preview */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#1E1B18]">
                  Prepared message preview
                </span>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A5D4E] hover:text-[#1E1B18]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy text</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-2 max-h-52 overflow-y-auto whitespace-pre-wrap rounded-sm border border-[#E5DEC9] bg-[#F3EEE5] p-3.5 font-sans text-xs leading-relaxed text-[#1E1B18] tabular-nums">
                {orderSummaryText}
              </pre>
            </div>

            <div className="mt-auto space-y-2.5 pt-6">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm bg-[#4A5D4E] px-5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#3B4B3E]"
              >
                <span>Open in WhatsApp</span>
                <ExternalLink className="h-4 w-4" strokeWidth={1.7} />
              </a>

              <button
                type="button"
                onClick={handleConfirmInquiry}
                className="inline-flex h-11 w-full items-center justify-center rounded-sm border border-[#4A5D4E] bg-[#FFFFFF] px-5 text-sm font-medium text-[#4A5D4E] transition-colors hover:bg-[#F3EEE5]"
              >
                Save Summary &amp; Clear Bag
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
