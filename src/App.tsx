import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Waves,
} from 'lucide-react';
import {
  buildPayPalCheckoutUrl,
  HARMONIC_TIERS,
  HarmonicTier,
  HERO_IMAGE,
  PAYPAL_MERCHANT_EMAIL,
  PRIMARY_HUB_URL,
  ProductCategory,
  SOVEREIGN_MATRIX,
  STORE_PRODUCTS,
  StoreProduct,
  TierOption,
} from './data/ecosystem';
import { Header } from './components/Header';
import { HarmonicAudioDeck } from './components/HarmonicAudioDeck';
import { ProductDetailModal } from './components/ProductDetailModal';
import { BagItem, CartDrawer } from './components/CartDrawer';
import { FlowTouchModal } from './components/FlowTouchModal';

const CATEGORIES: ProductCategory[] = [
  'All Editions',
  'Digital Ebooks',
  'Harmonic Audio',
  'Curated Assets',
];

export default function App() {
  const [activeCategory, setActiveCategory] =
    useState<ProductCategory>('All Editions');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTiersByProduct, setSelectedTiersByProduct] = useState<
    Record<string, number>
  >({});
  const [activeWaveTier, setActiveWaveTier] = useState<HarmonicTier>(54);
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState<{
    product: StoreProduct;
    tier: TierOption;
  } | null>(null);
  const [portalMode, setPortalMode] = useState<'flowtouch' | 'coastal' | null>(
    null
  );
  const [heroImgError, setHeroImgError] = useState(false);
  const [cardImgErrors, setCardImgErrors] = useState<Record<string, boolean>>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const filteredProducts = useMemo(() => {
    return STORE_PRODUCTS.filter((item) => {
      const matchesCategory =
        activeCategory === 'All Editions' || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.authorOrOrigin.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const getProductActiveTier = (product: StoreProduct): TierOption => {
    const chosenPrice = selectedTiersByProduct[product.id];
    return (
      product.tiers.find((t) => t.price === chosenPrice) ?? product.tiers[0]
    );
  };

  const addToBag = (
    sku: string,
    title: string,
    tierLabel: string,
    unitPrice: number,
    image?: string
  ) => {
    const key = `${sku}-${unitPrice}`;
    setBagItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        { key, sku, title, tierLabel, unitPrice, quantity: 1, image },
      ];
    });
    showToast(`Added ${title} ($${unitPrice.toLocaleString()}) to Bag`);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const bagCount = bagItems.reduce((sum, i) => sum + i.quantity, 0);
  const bagTotal = bagItems.reduce(
    (sum, i) => sum + i.unitPrice * i.quantity,
    0
  );

  const waveContributionPayPalUrl = buildPayPalCheckoutUrl(
    `Fluid Motion TV — Wave of Income Harmonic Tier ($${activeWaveTier})`,
    activeWaveTier,
    `FMTV-WAVE-${activeWaveTier}`
  );

  return (
    <div id="top" className="min-h-screen bg-[#F6F7F5] text-[#111A1D]">
      <Header
        bagCount={bagCount}
        bagTotal={bagTotal}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <main>
        {/* 1. Storefront Hero */}
        <section className="mx-auto max-w-[1280px] px-6 pb-12 pt-10 lg:pt-14">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-xl border border-[#DCE2DF] bg-white p-7 md:p-10 lg:col-span-6">
              <div>
                <p className="text-xs font-medium text-[#586569]">
                  Fluid Motion TV · Sovereign Publishing &amp; Harmonic Commerce
                </p>

                <h1
                  className="mt-4 font-display text-4xl font-semibold tracking-tight text-[#111A1D] sm:text-5xl"
                  style={{ textWrap: 'balance' }}
                >
                  Wave of Income
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#455358]">
                  A direct-to-patron storefront for digital monographs by Dr.
                  Agonine, 432Hz/528Hz harmonic audio editions, and curated
                  spatial assets—priced strictly in harmonic multiples of 3 and 9.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#catalog"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0D6E6E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#095252] whitespace-nowrap"
                >
                  <span>Explore Catalog</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#harmonic-tiers"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#DCE2DF] bg-white px-5 py-3 text-sm font-semibold text-[#111A1D] transition-colors hover:bg-[#EFF2F0] whitespace-nowrap"
                >
                  <span>Harmonic Tiers</span>
                </a>

                <button
                  type="button"
                  onClick={() => setPortalMode('flowtouch')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#0D6E6E] hover:underline whitespace-nowrap cursor-pointer"
                >
                  <Waves className="h-4 w-4" aria-hidden="true" />
                  <span>Open FlowTouch Viewer</span>
                </button>
              </div>
            </div>

            <div className="relative min-h-[300px] overflow-hidden rounded-xl border border-[#DCE2DF] bg-[#132024] lg:col-span-6">
              {!heroImgError ? (
                <img
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0E2429] to-[#173D40] p-8 text-white">
                  <span className="font-display text-2xl">
                    Waikato Pacific Swell · Fluid Motion TV
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-xs font-medium text-white/80">
                  Featured Release · Digital Monograph &amp; Audio
                </p>
                <p className="mt-1 font-display text-xl font-semibold">
                  Distinguished Thoughts &amp; Peace to the World Seed Pack
                </p>
              </div>
            </div>
          </div>

          {/* 4-Column Full-Width Spec Strip */}
          <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#DCE2DF] bg-[#DCE2DF] sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-white px-5 py-4">
              <p className="text-xs text-[#586569]">Harmonic Pricing Ladder</p>
              <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#111A1D]">
                $3 to $5,400 (3× / 9×)
              </p>
            </div>
            <div className="bg-white px-5 py-4">
              <p className="text-xs text-[#586569]">PayPal Merchant Route</p>
              <p className="mt-1 font-mono text-sm font-semibold text-[#111A1D] truncate">
                {PAYPAL_MERCHANT_EMAIL}
              </p>
            </div>
            <div className="bg-white px-5 py-4">
              <p className="text-xs text-[#586569]">Public Storefront Scope</p>
              <p className="mt-1 text-sm font-semibold text-[#111A1D]">
                Ebooks · Audio · Curated Assets
              </p>
            </div>
            <div className="bg-white px-5 py-4">
              <p className="text-xs text-[#586569]">Sovereign Architecture</p>
              <p className="mt-1 text-sm font-semibold text-[#111A1D]">
                3×3 Portal Matrix · Zero Tracking
              </p>
            </div>
          </div>
        </section>

        {/* 2. Featured Collection Grid & Wave of Income Tier Selector */}
        <section
          id="catalog"
          className="mx-auto max-w-[1280px] border-t border-[#DCE2DF] px-6 py-14"
        >
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-[#586569]">
                Curated Public Storefront
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[#111A1D]">
                Digital Editions &amp; Curated Assets
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Filter catalog by category"
                className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EFF2F0] p-1"
              >
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === category}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeCategory === category
                        ? 'bg-white text-[#111A1D] shadow-xs'
                        : 'text-[#526065] hover:text-[#111A1D]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <label className="relative block">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#586569]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search editions..."
                  aria-label="Search catalog editions"
                  className="h-9 w-48 rounded-lg border border-[#DCE2DF] bg-white pl-8 pr-3 text-xs text-[#111A1D] placeholder:text-[#78878C] focus:border-[#0D6E6E] focus:outline-none"
                />
              </label>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="mt-10 rounded-xl border border-[#DCE2DF] bg-white p-10 text-center">
              <p className="font-display text-lg font-semibold text-[#111A1D]">
                No matching editions found
              </p>
              <p className="mt-1 text-sm text-[#586569]">
                Clear your search filter to view all books, harmonic audio, and
                curated visual assets.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All Editions');
                  setSearchQuery('');
                }}
                className="mt-4 rounded-lg bg-[#0D6E6E] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => {
                const activeTier = getProductActiveTier(product);
                const hasError = cardImgErrors[product.id];

                return (
                  <article
                    key={product.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[#DCE2DF] bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setInspectedProduct({ product, tier: activeTier })
                      }
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFF2F0] text-left cursor-pointer"
                    >
                      {!hasError ? (
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setCardImgErrors((prev) => ({
                              ...prev,
                              [product.id]: true,
                            }))
                          }
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                          <span className="font-mono text-xs text-[#586569]">
                            {product.sku}
                          </span>
                          <span className="mt-1 font-display text-lg font-semibold text-[#111A1D]">
                            {product.title}
                          </span>
                        </div>
                      )}
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-[#586569]">
                          <span className="truncate">
                            {product.category} · {product.authorOrOrigin}
                          </span>
                          <span className="shrink-0 font-mono text-[11px] text-[#0D6E6E]">
                            {product.shortTag}
                          </span>
                        </div>

                        <h3 className="mt-1.5 font-display text-xl font-semibold text-[#111A1D]">
                          <button
                            type="button"
                            onClick={() =>
                              setInspectedProduct({ product, tier: activeTier })
                            }
                            className="text-left hover:text-[#0D6E6E] transition-colors cursor-pointer"
                          >
                            {product.title}
                          </button>
                        </h3>

                        <p className="mt-1 text-xs text-[#586569]">
                          {product.formatSummary}
                        </p>

                        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#455358]">
                          {product.description}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-[#E5EAE7] pt-4">
                        <div className="flex items-center justify-between gap-2">
                          <div
                            className="flex items-center gap-1"
                            role="group"
                            aria-label={`Select harmonic price tier for ${product.title}`}
                          >
                            {product.tiers.map((tier) => {
                              const selected = tier.price === activeTier.price;
                              return (
                                <button
                                  key={tier.price}
                                  type="button"
                                  onClick={() =>
                                    setSelectedTiersByProduct((prev) => ({
                                      ...prev,
                                      [product.id]: tier.price,
                                    }))
                                  }
                                  className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                                    selected
                                      ? 'bg-[#111A1D] text-white'
                                      : 'bg-[#EFF2F0] text-[#526065] hover:text-[#111A1D]'
                                  }`}
                                >
                                  ${tier.price}
                                </button>
                              );
                            })}
                          </div>

                          <span className="font-mono text-base font-semibold tabular-nums text-[#111A1D]">
                            ${activeTier.price.toLocaleString()}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              addToBag(
                                product.sku,
                                product.title,
                                activeTier.label,
                                activeTier.price,
                                product.image
                              )
                            }
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0D6E6E] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#095252] whitespace-nowrap cursor-pointer"
                          >
                            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Add to Bag</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setInspectedProduct({ product, tier: activeTier })
                            }
                            className="inline-flex items-center justify-center rounded-lg border border-[#DCE2DF] bg-white px-3.5 py-2 text-xs font-semibold text-[#111A1D] transition-colors hover:bg-[#EFF2F0] whitespace-nowrap cursor-pointer"
                          >
                            Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Direct Wave of Income Harmonic Tier Ladder */}
          <div
            id="harmonic-tiers"
            className="mt-12 rounded-xl border border-[#DCE2DF] bg-white p-6 md:p-8"
          >
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                <p className="text-xs font-medium text-[#586569]">
                  Direct Harmonic Patronage &amp; Licensing · Multiples of 3 &amp; 9
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#111A1D]">
                  Wave of Income Harmonic Tier Selector
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-[#526065]">
                  Select any harmonic tier below to allocate a direct Wave of
                  Income contribution or licensing credit via{' '}
                  <span className="font-mono text-[#111A1D]">
                    {PAYPAL_MERCHANT_EMAIL}
                  </span>
                  .
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    addToBag(
                      `FMTV-WAVE-${activeWaveTier}`,
                      'Wave of Income Harmonic Allocation',
                      `Tier $${activeWaveTier.toLocaleString()}`,
                      activeWaveTier
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0D6E6E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#095252] whitespace-nowrap cursor-pointer"
                >
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">
                    Add ${activeWaveTier.toLocaleString()} Tier
                  </span>
                </button>

                <a
                  href={waveContributionPayPalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE2DF] bg-white px-4 py-2.5 text-sm font-semibold text-[#111A1D] transition-colors hover:bg-[#EFF2F0] whitespace-nowrap"
                >
                  <span>PayPal Instant</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-11">
              {HARMONIC_TIERS.map((tier) => {
                const isActive = tier === activeWaveTier;
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setActiveWaveTier(tier)}
                    className={`rounded-lg border py-2.5 font-mono text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#0D6E6E] bg-[#0D6E6E] text-white'
                        : 'border-[#DCE2DF] bg-[#F6F7F5] text-[#111A1D] hover:border-[#9EB0AA]'
                    }`}
                  >
                    ${tier.toLocaleString()}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Unisounds 432Hz/528Hz Audio Deck & Sovereign 3x3 Portal Matrix */}
        <section
          id="audio-deck"
          className="mx-auto max-w-[1280px] border-t border-[#DCE2DF] px-6 py-14"
        >
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <HarmonicAudioDeck />
            </div>

            <div id="sovereign-matrix" className="lg:col-span-7">
              <div className="rounded-xl border border-[#DCE2DF] bg-white p-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#586569]">
                      Sovereign Domain &amp; Portal Architecture
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-semibold text-[#111A1D]">
                      3×3 Ecosystem Matrix
                    </h2>
                  </div>
                  <a
                    href={PRIMARY_HUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D6E6E] hover:underline whitespace-nowrap"
                  >
                    <span>Primary Hub (fluidmotiontv-oss)</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {SOVEREIGN_MATRIX.map((node) => (
                    <div
                      key={node.id}
                      className="flex flex-col justify-between rounded-lg border border-[#E5EAE7] bg-[#F6F7F5] p-4"
                    >
                      <div>
                        <p className="font-mono text-[11px] font-medium text-[#0D6E6E]">
                          {node.domain}
                        </p>
                        <h3 className="mt-1 text-sm font-semibold text-[#111A1D]">
                          {node.nodeTitle}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#526065]">
                          {node.description}
                        </p>
                      </div>

                      <ul className="mt-4 space-y-2.5 border-t border-[#DCE2DF] pt-3">
                        {node.subNodes.map((sub) => (
                          <li key={sub.id} className="text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-semibold text-[#111A1D]">
                                {sub.name}
                              </span>
                              {sub.interactiveMode === 'flowtouch' && (
                                <button
                                  type="button"
                                  onClick={() => setPortalMode('flowtouch')}
                                  className="text-[11px] font-semibold text-[#0D6E6E] hover:underline cursor-pointer shrink-0"
                                >
                                  Launch
                                </button>
                              )}
                              {sub.interactiveMode === 'coastal' && (
                                <button
                                  type="button"
                                  onClick={() => setPortalMode('coastal')}
                                  className="text-[11px] font-semibold text-[#0D6E6E] hover:underline cursor-pointer shrink-0"
                                >
                                  Inspect
                                </button>
                              )}
                            </div>
                            <p className="mt-0.5 text-[11px] text-[#586569]">
                              {sub.metricLabel}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 4. Clean Editorial Footer */}
      <footer className="border-t border-[#DCE2DF] bg-white">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 px-6 py-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-base font-semibold text-[#111A1D]">
              Fluid Motion TV &amp; Dragon 9
            </p>
            <p className="mt-1 text-xs text-[#586569]">
              Zero-tracking local-first publishing · PayPal checkout:{' '}
              <span className="font-mono text-[#111A1D]">
                {PAYPAL_MERCHANT_EMAIL}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#526065]">
            <a href="#catalog" className="hover:text-[#111A1D]">
              Catalog
            </a>
            <a href="#harmonic-tiers" className="hover:text-[#111A1D]">
              Harmonic Tiers
            </a>
            <button
              type="button"
              onClick={() => setPortalMode('flowtouch')}
              className="hover:text-[#111A1D] cursor-pointer"
            >
              FlowTouch 3D
            </button>
            <button
              type="button"
              onClick={() => setPortalMode('coastal')}
              className="hover:text-[#111A1D] cursor-pointer"
            >
              Waikato Surf Feed
            </button>
            <a
              href={PRIMARY_HUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111A1D]"
            >
              fluidmotiontv-oss.github.io
            </a>
          </div>
        </div>
      </footer>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-lg border border-[#DCE2DF] bg-[#111A1D] px-4 py-2.5 text-xs font-medium text-white shadow-lg"
        >
          {toastMessage}
        </div>
      )}

      <ProductDetailModal
        key={inspectedProduct?.product.id ?? 'closed'}
        product={inspectedProduct?.product ?? null}
        initialTier={inspectedProduct?.tier}
        onClose={() => setInspectedProduct(null)}
        onAddToBag={(product, tier) =>
          addToBag(
            product.sku,
            product.title,
            tier.label,
            tier.price,
            product.image
          )
        }
      />

      <CartDrawer
        isOpen={isBagOpen}
        items={bagItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagItems([])}
      />

      <FlowTouchModal
        mode={portalMode}
        onClose={() => setPortalMode(null)}
      />
    </div>
  );
}
