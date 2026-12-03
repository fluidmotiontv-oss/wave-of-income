import { useState } from 'react';
import { Check, ExternalLink, ShoppingBag, X } from 'lucide-react';
import {
  buildPayPalCheckoutUrl,
  PAYPAL_MERCHANT_EMAIL,
  StoreProduct,
  TierOption,
} from '../data/ecosystem';

interface ProductDetailModalProps {
  product: StoreProduct | null;
  initialTier?: TierOption;
  onClose: () => void;
  onAddToBag: (product: StoreProduct, tier: TierOption) => void;
}

export function ProductDetailModal({
  product,
  initialTier,
  onClose,
  onAddToBag,
}: ProductDetailModalProps) {
  const [selectedTierPrice, setSelectedTierPrice] = useState<number>(
    initialTier?.price ?? product?.tiers[0].price ?? 9
  );
  const [imageError, setImageError] = useState(false);

  if (!product) return null;

  const activeTier =
    product.tiers.find((t) => t.price === selectedTierPrice) ?? product.tiers[0];
  const paypalHref = buildPayPalCheckoutUrl(
    `${product.title} — ${activeTier.label}`,
    activeTier.price,
    `${product.sku}-${activeTier.price}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111A1D]/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-4xl overflow-hidden rounded-xl border border-[#DCE2DF] bg-white shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE2DF] bg-white/95 text-[#111A1D] transition-colors hover:bg-[#EFF2F0] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative flex min-h-[280px] items-center justify-center bg-[#EFF2F0]">
          {!imageError ? (
            <img
              src={product.image}
              alt={product.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full max-h-[540px] object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
              <span className="font-mono text-xs text-[#586569]">{product.sku}</span>
              <span className="mt-2 font-display text-xl font-semibold text-[#111A1D]">
                {product.title}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between p-6 md:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#586569]">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.authorOrOrigin}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{product.sku}</span>
            </div>

            <h2
              id="pdp-title"
              className="mt-2 font-display text-2xl font-semibold text-[#111A1D]"
            >
              {product.title}
            </h2>

            <p className="mt-1 text-xs font-medium text-[#586569]">
              {product.formatSummary}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#3B494E]">
              {product.description}
            </p>

            <ul className="mt-4 space-y-2 border-t border-[#E5EAE7] pt-4 text-xs text-[#3B494E]">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D6E6E]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <p className="text-xs font-semibold text-[#111A1D]">
                Select Harmonic Edition Tier
              </p>
              <div className="mt-2 grid grid-cols-1 gap-2">
                {product.tiers.map((tier) => {
                  const isSelected = tier.price === activeTier.price;
                  return (
                    <button
                      key={tier.price}
                      type="button"
                      onClick={() => setSelectedTierPrice(tier.price)}
                      className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#0D6E6E] bg-[#0D6E6E]/6 text-[#111A1D]'
                          : 'border-[#DCE2DF] bg-white text-[#526065] hover:border-[#9EB0AA]'
                      }`}
                    >
                      <div>
                        <span className="block text-xs font-semibold text-[#111A1D]">
                          {tier.label}
                        </span>
                        <span className="block text-[11px] text-[#586569]">
                          {tier.deliverable}
                        </span>
                      </div>
                      <span className="font-mono text-sm font-semibold tabular-nums text-[#111A1D]">
                        ${tier.price.toLocaleString()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-[#E5EAE7] pt-5">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddToBag(product, activeTier);
                  onClose();
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#0D6E6E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#095252] whitespace-nowrap cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">
                  Add to Bag · ${activeTier.price.toLocaleString()}
                </span>
              </button>

              <a
                href={paypalHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#DCE2DF] bg-white px-4 py-2.5 text-sm font-semibold text-[#111A1D] transition-colors hover:bg-[#EFF2F0] whitespace-nowrap"
              >
                <span>PayPal Direct</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-2.5 text-[11px] text-[#586569]">
              PayPal checkout routes exclusively to{' '}
              <span className="font-mono text-[#111A1D]">{PAYPAL_MERCHANT_EMAIL}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
