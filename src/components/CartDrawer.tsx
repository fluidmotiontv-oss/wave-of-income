import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { buildPayPalCheckoutUrl, PAYPAL_MERCHANT_EMAIL } from '../data/ecosystem';

export interface BagItem {
  key: string;
  sku: string;
  title: string;
  tierLabel: string;
  unitPrice: number;
  quantity: number;
  image?: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: CartDrawerProps) {
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string;
    total: number;
    itemCount: number;
    paypalUrl: string;
  } | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const summaryName =
    items.length === 1
      ? `${items[0].title} (${items[0].tierLabel})`
      : `Fluid Motion TV Wave Bundle (${totalCount} items)`;

  const combinedPayPalUrl = buildPayPalCheckoutUrl(
    summaryName,
    subtotal,
    items.map((i) => `${i.sku}x${i.quantity}`).join(',')
  );

  const handleConfirmOrderPreview = () => {
    const orderId = `FM-${Math.floor(1000 + Math.random() * 8999)}`;
    setConfirmedOrder({
      orderId,
      total: subtotal,
      itemCount: totalCount,
      paypalUrl: combinedPayPalUrl,
    });
    onClearBag();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#111A1D]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-[#DCE2DF] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5EAE7] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-[#0D6E6E]" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-[#111A1D]">
              Wave Bag
            </h2>
            <span className="font-mono text-xs text-[#586569] tabular-nums">
              · {totalCount} {totalCount === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmedOrder(null);
              onClose();
            }}
            aria-label="Close bag"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#526065] transition-colors hover:bg-[#EFF2F0] hover:text-[#111A1D] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmedOrder ? (
            <div className="rounded-xl border border-[#DCE2DF] bg-[#F6F7F5] p-6">
              <div className="flex items-center gap-2 text-[#0D6E6E]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <span className="text-sm font-semibold">
                  Order #{confirmedOrder.orderId} Prepared
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#526065]">
                Your Wave of Income selection ({confirmedOrder.itemCount} items,
                total{' '}
                <span className="font-mono font-semibold text-[#111A1D] tabular-nums">
                  ${confirmedOrder.total.toLocaleString()} USD
                </span>
                ) is ready for settlement via PayPal to{' '}
                <span className="font-mono text-[#111A1D]">
                  {PAYPAL_MERCHANT_EMAIL}
                </span>
                .
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={confirmedOrder.paypalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0D6E6E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#095252]"
                >
                  <span>Complete PayPal Settlement</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setConfirmedOrder(null)}
                  className="rounded-lg border border-[#DCE2DF] bg-white px-4 py-2 text-xs font-medium text-[#111A1D] hover:bg-[#EFF2F0] cursor-pointer"
                >
                  Return to Storefront
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag
                className="h-8 w-8 text-[#9EB0AA]"
                aria-hidden="true"
              />
              <p className="mt-3 font-display text-lg font-semibold text-[#111A1D]">
                Your bag is empty
              </p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#586569]">
                Select a digital monograph, 432Hz/528Hz audio edition, or harmonic
                patronage tier in multiples of 3 and 9.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5EAE7]">
              {items.map((item) => (
                <li key={item.key} className="py-4 first:pt-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#111A1D] truncate">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#586569]">
                        {item.tierLabel} ·{' '}
                        <span className="font-mono">{item.sku}</span>
                      </p>
                      <div className="mt-3 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label={`Decrease quantity of ${item.title}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#DCE2DF] text-[#111A1D] hover:bg-[#EFF2F0] cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center font-mono text-xs font-medium tabular-nums text-[#111A1D]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label={`Increase quantity of ${item.title}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#DCE2DF] text-[#111A1D] hover:bg-[#EFF2F0] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <span className="font-mono text-sm font-semibold tabular-nums text-[#111A1D]">
                        ${(item.unitPrice * item.quantity).toLocaleString()}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.title}`}
                        className="inline-flex items-center gap-1 text-[11px] text-[#586569] hover:text-[#B91C1C] cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !confirmedOrder && (
          <div className="border-t border-[#E5EAE7] bg-[#F6F7F5] px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#526065]">Harmonic Subtotal</span>
              <span className="font-mono text-lg font-semibold tabular-nums text-[#111A1D]">
                ${subtotal.toLocaleString()} USD
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[#586569]">
              Direct PayPal recipient:{' '}
              <span className="font-mono text-[#111A1D]">
                {PAYPAL_MERCHANT_EMAIL}
              </span>
            </p>

            <div className="mt-4 flex flex-col gap-2">
              <a
                href={combinedPayPalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0D6E6E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#095252]"
              >
                <span>Pay with PayPal</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleConfirmOrderPreview}
                className="inline-flex w-full items-center justify-center rounded-lg border border-[#DCE2DF] bg-white px-5 py-2 text-xs font-semibold text-[#111A1D] transition-colors hover:bg-[#EFF2F0] cursor-pointer"
              >
                Prepare Order Receipt
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
