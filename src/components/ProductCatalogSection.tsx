import { useEffect, useMemo, useState } from 'react';
import {
  ExternalLink,
  Minus,
  Pencil,
  Percent,
  Plus,
  RotateCcw,
  ShoppingBag,
  Tag,
  Trash2,
  TrendingDown,
  TrendingUp,
  X,
} from 'lucide-react';
import { ECO_PRODUCTS, EcoProduct } from '../data/content';
import {
  adjustProductPrice,
  ProductPriceOverride,
  resolveProductPrice,
  sanitizeDiscount,
  sanitizePrice,
} from '../utils/pricing';
import {
  buildCartWhatsAppUrl,
  buildProductWhatsAppUrl,
  CartItem,
  formatRupiah,
} from '../utils/zeroWaste';
import { RevealSection } from './RevealSection';

const PRICING_STORAGE_KEY = 'bbbb-product-pricing';
const DISCOUNT_PRESETS = [0, 10, 20, 30];

interface ProductCatalogSectionProps {
  priceEditMode: boolean;
  onSetPriceEditMode: (active: boolean) => void;
}

type PricingMap = Record<string, ProductPriceOverride>;

function loadSavedPricing(): PricingMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(PRICING_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object') {
      return parsed as PricingMap;
    }
  } catch {
    // Ignore invalid storage
  }
  return {};
}

function BambooToothbrushStudioArtwork() {
  return (
    <div
      role="img"
      aria-label="Ilustrasi studio empat sikat gigi bambu biodegradable alami dengan bulu charcoal lembut di atas permukaan batu travertine"
      className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#EDE7DC] via-[#E5DEC9] to-[#D8CEB8] dark:from-[#262C24] dark:via-[#20261F] dark:to-[#1A2019]"
    >
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="bambooWood" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#D7B27B" />
            <stop offset="55%" stopColor="#C49A5E" />
            <stop offset="100%" stopColor="#A97D45" />
          </linearGradient>
          <linearGradient id="stoneShadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="95" cy="70" r="110" fill="#FFFFFF" fillOpacity="0.22" />
        <ellipse cx="200" cy="248" rx="145" ry="18" fill="url(#stoneShadow)" />
        <path
          d="M52 240C72 195 112 178 148 182C132 218 96 244 52 240Z"
          fill="#40916C"
          fillOpacity="0.28"
        />
        <path
          d="M56 236L132 192"
          stroke="#1B4332"
          strokeOpacity="0.32"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {[128, 174, 220, 266].map((x, idx) => {
          const isCharcoal = idx % 2 === 0;
          const yOffset = idx % 2 === 0 ? 0 : 10;
          return (
            <g key={x} transform={`translate(${x}, ${36 + yOffset})`}>
              <rect
                x="5"
                y="6"
                width="16"
                height="202"
                rx="8"
                fill="#1F2937"
                fillOpacity="0.14"
              />
              <rect
                x="14"
                y="14"
                width="14"
                height="34"
                rx="3"
                fill={isCharcoal ? '#2B3033' : '#EFECE4'}
                stroke={isCharcoal ? '#1A1E20' : '#C9C2B2'}
                strokeWidth="1"
              />
              {[19, 25, 31, 37, 43].map((by) => (
                <line
                  key={by}
                  x1="15"
                  y1={by}
                  x2="27"
                  y2={by}
                  stroke={isCharcoal ? '#485056' : '#D5CEBD'}
                  strokeWidth="1"
                />
              ))}
              <rect
                x="0"
                y="4"
                width="16"
                height="200"
                rx="8"
                fill="url(#bambooWood)"
              />
              <line
                x1="1"
                y1="96"
                x2="15"
                y2="96"
                stroke="#8F6736"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              <line
                x1="1"
                y1="154"
                x2="15"
                y2="154"
                stroke="#8F6736"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              <rect
                x="3"
                y="10"
                width="3"
                height="186"
                rx="1.5"
                fill="#FFF8EB"
                fillOpacity="0.32"
              />
            </g>
          );
        })}
        <path
          d="M114 176C160 184 240 184 294 176"
          stroke="#7A5B36"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M114 182C160 190 240 190 294 182"
          stroke="#96744B"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function ProductVisual({ product }: { product: EcoProduct }) {
  const [failed, setFailed] = useState(false);

  if (product.visualType === 'svg-toothbrush') {
    return <BambooToothbrushStudioArtwork />;
  }

  if (failed || !product.imageUrl) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EAEFE9] to-[#DAE5DB] dark:from-[#1B2B22] dark:to-[#132019] p-6 text-center">
        <span className="font-display text-sm font-bold text-[#1B4332] dark:text-[#E8F3EC]">
          {product.name}
        </span>
        <span className="mt-1 text-xs text-[#4B5563] dark:text-[#A3B8AC]">
          {product.ecoLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={product.imageUrl}
      alt={`${product.name} — ${product.ecoLabel}`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export function ProductCatalogSection({
  priceEditMode,
  onSetPriceEditMode,
}: ProductCatalogSectionProps) {
  const [pricingOverrides, setPricingOverrides] = useState<PricingMap>(
    loadSavedPricing
  );
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        PRICING_STORAGE_KEY,
        JSON.stringify(pricingOverrides)
      );
    } catch {
      // Ignore storage restrictions
    }
  }, [pricingOverrides]);

  const getProductPricing = (product: EcoProduct) =>
    resolveProductPrice(product.price, pricingOverrides[product.id]);

  const updateProductPricing = (
    product: EcoProduct,
    updater: (prev: ProductPriceOverride) => ProductPriceOverride
  ) => {
    setPricingOverrides((prev) => {
      const current = prev[product.id] || {
        currentPrice: product.price,
        discountPercent: 0,
      };
      const next = updater(current);
      return {
        ...prev,
        [product.id]: {
          currentPrice: sanitizePrice(next.currentPrice, product.price),
          discountPercent: sanitizeDiscount(next.discountPercent),
        },
      };
    });
  };

  const resetSingleProduct = (productId: string) => {
    setPricingOverrides((prev) => {
      const copy = { ...prev };
      delete copy[productId];
      return copy;
    });
  };

  const applyAllDiscount = (percent: number) => {
    const safePercent = sanitizeDiscount(percent);
    setPricingOverrides((prev) => {
      const next: PricingMap = { ...prev };
      for (const product of ECO_PRODUCTS) {
        const existing = next[product.id];
        next[product.id] = {
          currentPrice: existing ? existing.currentPrice : product.price,
          discountPercent: safePercent,
        };
      }
      return next;
    });
  };

  const resetAllPricing = () => {
    setPricingOverrides({});
  };

  const totalCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartWithResolvedPrices = useMemo(
    () =>
      cart.map((item) => {
        const pricing = resolveProductPrice(
          item.product.price,
          pricingOverrides[item.product.id]
        );
        return {
          ...item,
          unitPrice: pricing.finalPrice,
          pricing,
        };
      }),
    [cart, pricingOverrides]
  );

  const totalPrice = useMemo(
    () =>
      cartWithResolvedPrices.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0
      ),
    [cartWithResolvedPrices]
  );

  const addToCart = (product: EcoProduct) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  const updateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  return (
    <section
      id="produk"
      className="scroll-mt-16 py-16 sm:py-20 lg:py-24 eco-band-surface border-t border-[#DCE5DC] dark:border-[#22352B]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#40916C] dark:text-[#74C69D]">
                Toko Hijau · Kurasi Produk &amp; Hasil Upcycling Lokal
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1B4332] dark:text-[#F3F6F3] [text-wrap:balance]">
                Produk Ramah Lingkungan &amp; Kreasi Barang Bekas Berharga
              </h2>
              <p className="mt-3 text-base text-[#4B5563] dark:text-[#B4C7BC]">
                Termasuk lilin aromaterapi mewah dari minyak jelantah hingga peralatan
                harian alami. Harga dapat disesuaikan langsung saat bahan baku naik/turun
                maupun saat promo diskon berlangsung.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onSetPriceEditMode(!priceEditMode);
                  setEditingProductId(null);
                }}
                aria-pressed={priceEditMode}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40916C] ${
                  priceEditMode
                    ? 'border-[#B8563A] bg-[#B8563A] text-white dark:border-[#D97757] dark:bg-[#D97757] dark:text-[#120A07]'
                    : 'border-[#CBD6CB] dark:border-[#2C4537] bg-white dark:bg-[#18261F] text-[#1B4332] dark:text-[#F3F6F3] hover:bg-[#FAF8F3] dark:hover:bg-[#203329]'
                }`}
              >
                <Percent className="h-4 w-4 shrink-0" />
                <span>
                  {priceEditMode ? 'Tutup Editor Harga' : 'Atur Harga & Diskon'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label={`Buka daftar pesanan, ${totalCount} barang`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-xl border border-[#CBD6CB] dark:border-[#2C4537] bg-white dark:bg-[#18261F] hover:bg-[#FAF8F3] dark:hover:bg-[#203329] px-4 py-2 text-sm font-semibold text-[#1B4332] dark:text-[#F3F6F3] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40916C]"
              >
                <ShoppingBag className="h-4 w-4 text-[#40916C] dark:text-[#74C69D]" />
                <span>Daftar Pesanan</span>
                <span
                  data-testid="cart-count"
                  className="font-mono-tabular inline-flex h-5 min-w-[20px] items-center justify-center rounded-md bg-[#1B4332] dark:bg-[#40916C] px-1.5 text-xs font-bold text-white dark:text-[#08130E]"
                >
                  {totalCount}
                </span>
              </button>
            </div>
          </div>

          {/* Global Price & Discount Management Bar (Visible when Price Edit Mode is Active) */}
          {priceEditMode && (
            <div
              data-testid="global-price-toolbar"
              className="mt-6 rounded-2xl border border-[#D4DFD4] dark:border-[#2B4336] bg-white/95 dark:bg-[#16261E] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div>
                <p className="font-display text-sm font-bold text-[#1B4332] dark:text-[#F3F6F3]">
                  Mode Pengaturan Harga Naik/Turun &amp; Diskon Aktif
                </p>
                <p className="mt-0.5 text-xs text-[#4B5563] dark:text-[#A3B8AC]">
                  Sesuaikan harga tiap produk di bawah atau terapkan diskon promo massal
                  untuk seluruh katalog.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {DISCOUNT_PRESETS.map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => applyAllDiscount(pct)}
                    className="min-h-[36px] rounded-lg border border-[#DCE5DC] dark:border-[#2C4537] bg-[#FAF8F3] dark:bg-[#101C16] hover:border-[#40916C] px-3 py-1.5 text-xs font-semibold text-[#1B4332] dark:text-[#E8F3EC] transition-colors whitespace-nowrap"
                  >
                    {pct === 0 ? 'Tanpa Diskon' : `Diskon Semua ${pct}%`}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={resetAllPricing}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E5C5B8] dark:border-[#5D3326] px-3 py-1.5 text-xs font-semibold text-[#9F472E] dark:text-[#F4B393] hover:bg-[#FDF3EF] dark:hover:bg-[#2A1914] transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Semua Harga</span>
                </button>
              </div>
            </div>
          )}

          {/* 1 / 2 / 3 Responsive Product Grid */}
          <div
            data-testid="product-grid"
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
          >
            {ECO_PRODUCTS.map((product) => {
              const pricing = getProductPricing(product);
              const waUrl = buildProductWhatsAppUrl(product, pricing, 1);
              const isJustAdded = justAddedId === product.id;
              const isCardEditing = priceEditMode || editingProductId === product.id;

              return (
                <article
                  key={product.id}
                  data-testid={`product-card-${product.id}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE4DC] dark:border-[#263B30] bg-white/95 dark:bg-[#16261E]/95 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAEFE9] dark:bg-[#1E2E26]">
                    <ProductVisual product={product} />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      {/* Clean unboxed eco metadata */}
                      <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#40916C] dark:text-[#74C69D]">
                        <span>{product.ecoLabel}</span>
                        <span aria-hidden="true" className="text-[#9CA3AF] dark:text-[#557061]">
                          ·
                        </span>
                        <span className="text-[#4B5563] dark:text-[#A3B8AC]">
                          {product.originNote}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#1B4332] dark:text-[#F3F6F3]">
                        {product.name}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#B4C7BC]">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#EDF2ED] dark:border-[#263B30]">
                      {/* Price + Trend + Discount Readout */}
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span
                              data-testid={`final-price-${product.id}`}
                              className="font-mono-tabular text-lg font-bold text-[#1B4332] dark:text-[#F3F6F3]"
                            >
                              {formatRupiah(pricing.finalPrice)}
                            </span>
                            {pricing.discountPercent > 0 && (
                              <span className="font-mono-tabular text-xs text-[#6B7280] dark:text-[#8DA598] line-through">
                                {formatRupiah(pricing.currentPrice)}
                              </span>
                            )}
                          </div>

                          {/* Unboxed textual status for price rise / drop / discount */}
                          <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs font-medium">
                            {pricing.discountPercent > 0 && (
                              <span className="inline-flex items-center gap-1 text-[#B8563A] dark:text-[#F4A688]">
                                <Tag className="h-3 w-3 shrink-0" aria-hidden="true" />
                                <span>
                                  Diskon {pricing.discountPercent}% · Hemat{' '}
                                  {formatRupiah(pricing.savingsAmount)}
                                </span>
                              </span>
                            )}
                            {pricing.trend === 'up' && (
                              <span className="inline-flex items-center gap-1 text-[#B45309] dark:text-[#FBBF24]">
                                <TrendingUp className="h-3 w-3 shrink-0" aria-hidden="true" />
                                <span>
                                  Harga Naik +{formatRupiah(pricing.priceDelta)}
                                </span>
                              </span>
                            )}
                            {pricing.trend === 'down' && (
                              <span className="inline-flex items-center gap-1 text-[#15803D] dark:text-[#74C69D]">
                                <TrendingDown className="h-3 w-3 shrink-0" aria-hidden="true" />
                                <span>
                                  Harga Turun -{formatRupiah(Math.abs(pricing.priceDelta))}
                                </span>
                              </span>
                            )}
                            {pricing.discountPercent === 0 &&
                              pricing.trend === 'same' && (
                                <span className="text-[#4B5563] dark:text-[#9CB3A6]">
                                  Harga normal · Siap kirim
                                </span>
                              )}
                          </div>
                        </div>

                        {!priceEditMode && (
                          <button
                            type="button"
                            onClick={() =>
                              setEditingProductId((prev) =>
                                prev === product.id ? null : product.id
                              )
                            }
                            aria-expanded={editingProductId === product.id}
                            aria-label={`Edit harga dan diskon ${product.name}`}
                            className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-[#DCE5DC] dark:border-[#2C4537] px-2.5 text-xs font-medium text-[#4B5563] dark:text-[#B4C7BC] hover:border-[#40916C] hover:text-[#1B4332] dark:hover:text-white transition-colors whitespace-nowrap"
                          >
                            <Pencil className="h-3 w-3" />
                            <span>Edit</span>
                          </button>
                        )}
                      </div>

                      {/* Inline Price (Up/Down) & Discount Controls */}
                      {isCardEditing && (
                        <div className="mb-3.5 rounded-xl border border-[#DCE5DC] dark:border-[#2C4537] bg-[#FAF8F3] dark:bg-[#101C16] p-3 space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <label
                              htmlFor={`price-input-${product.id}`}
                              className="text-[11px] font-semibold text-[#1B4332] dark:text-[#D5E3DA]"
                            >
                              Atur Harga (Rp)
                            </label>
                            <button
                              type="button"
                              onClick={() => resetSingleProduct(product.id)}
                              className="text-[11px] font-semibold text-[#B8563A] dark:text-[#F4A688] hover:underline"
                            >
                              Reset ({formatRupiah(product.price)})
                            </button>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                updateProductPricing(product, (curr) => ({
                                  ...curr,
                                  currentPrice: adjustProductPrice(
                                    curr.currentPrice,
                                    -5000
                                  ),
                                }))
                              }
                              aria-label={`Turunkan harga ${product.name} Rp 5.000`}
                              className="min-h-[34px] rounded-lg border border-[#CBD6CB] dark:border-[#2C4537] bg-white dark:bg-[#18261F] px-2 text-xs font-semibold text-[#15803D] dark:text-[#74C69D] hover:bg-[#EFF4EE] dark:hover:bg-[#21352B] whitespace-nowrap"
                            >
                              -5rb
                            </button>
                            <input
                              id={`price-input-${product.id}`}
                              type="number"
                              min={1000}
                              step={1000}
                              value={pricing.currentPrice}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                updateProductPricing(product, (curr) => ({
                                  ...curr,
                                  currentPrice: Number.isNaN(val)
                                    ? product.price
                                    : val,
                                }));
                              }}
                              className="font-mono-tabular min-h-[34px] w-full min-w-0 rounded-lg border border-[#CBD6CB] dark:border-[#2C4537] bg-white dark:bg-[#0D1611] px-2.5 text-xs font-semibold text-[#1F2937] dark:text-[#F3F6F3] focus:outline-2 focus:outline-[#40916C]"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateProductPricing(product, (curr) => ({
                                  ...curr,
                                  currentPrice: adjustProductPrice(
                                    curr.currentPrice,
                                    5000
                                  ),
                                }))
                              }
                              aria-label={`Naikkan harga ${product.name} Rp 5.000`}
                              className="min-h-[34px] rounded-lg border border-[#CBD6CB] dark:border-[#2C4537] bg-white dark:bg-[#18261F] px-2 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24] hover:bg-[#FEF8EE] dark:hover:bg-[#2A2416] whitespace-nowrap"
                            >
                              +5rb
                            </button>
                          </div>

                          <div>
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <label
                                htmlFor={`discount-input-${product.id}`}
                                className="text-[11px] font-semibold text-[#1B4332] dark:text-[#D5E3DA]"
                              >
                                Diskon (%)
                              </label>
                              <div className="flex items-center gap-1">
                                {DISCOUNT_PRESETS.map((pct) => (
                                  <button
                                    key={pct}
                                    type="button"
                                    onClick={() =>
                                      updateProductPricing(product, (curr) => ({
                                        ...curr,
                                        discountPercent: pct,
                                      }))
                                    }
                                    className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold transition-colors ${
                                      pricing.discountPercent === pct
                                        ? 'bg-[#B8563A] text-white dark:bg-[#D97757] dark:text-[#120A07]'
                                        : 'bg-white dark:bg-[#18261F] text-[#4B5563] dark:text-[#A3B8AC] border border-[#DCE5DC] dark:border-[#2C4537]'
                                    }`}
                                  >
                                    {pct}%
                                  </button>
                                ))}
                              </div>
                            </div>
                            <input
                              id={`discount-input-${product.id}`}
                              type="number"
                              min={0}
                              max={90}
                              value={pricing.discountPercent}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                updateProductPricing(product, (curr) => ({
                                  ...curr,
                                  discountPercent: Number.isNaN(val) ? 0 : val,
                                }));
                              }}
                              className="font-mono-tabular min-h-[34px] w-full rounded-lg border border-[#CBD6CB] dark:border-[#2C4537] bg-white dark:bg-[#0D1611] px-2.5 text-xs font-semibold text-[#1F2937] dark:text-[#F3F6F3] focus:outline-2 focus:outline-[#40916C]"
                            />
                          </div>
                        </div>
                      )}

                      {/* Primary Order Actions */}
                      <div className="flex items-center gap-2">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Pesan ${product.name} via WhatsApp`}
                          className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#1B4332] hover:bg-[#143326] dark:bg-[#40916C] dark:hover:bg-[#52B788] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white dark:text-[#08130E] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40916C]"
                        >
                          <span>Pesan Produk</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>

                        <button
                          type="button"
                          onClick={() => addToCart(product)}
                          aria-label={`Tambahkan ${product.name} ke daftar pesanan`}
                          className={`inline-flex min-h-[42px] items-center justify-center rounded-xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40916C] ${
                            isJustAdded
                              ? 'border-[#40916C] bg-[#EFF4EE] dark:bg-[#233B2E] text-[#1B4332] dark:text-[#74C69D]'
                              : 'border-[#DCE4DC] dark:border-[#2C4537] text-[#1F2937] dark:text-[#E8F3EC] hover:bg-[#EFF4EE] dark:hover:bg-[#21342A]'
                          }`}
                        >
                          {isJustAdded ? 'Ditambahkan' : '+ Daftar'}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </RevealSection>
      </div>

      {/* Order List Slide-Over Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col bg-[#FAF8F3] dark:bg-[#14201A] text-[#1F2937] dark:text-[#F3F6F3] border-l border-[#DCE4DC] dark:border-[#263B30] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E2E8E2] dark:border-[#263B30] px-5 py-4">
              <div>
                <h3
                  id="cart-drawer-title"
                  className="font-display text-lg font-bold text-[#1B4332] dark:text-[#F3F6F3]"
                >
                  Daftar Pesanan Toko Hijau
                </h3>
                <p className="text-xs text-[#4B5563] dark:text-[#A3B8AC]">
                  {totalCount} barang dipilih
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Tutup daftar pesanan"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE4DC] dark:border-[#263B30] hover:bg-[#EFF4EE] dark:hover:bg-[#1E3128]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {cartWithResolvedPrices.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="h-10 w-10 text-[#9CA3AF] dark:text-[#4D6659]" />
                  <p className="mt-3 font-display text-base font-semibold text-[#1B4332] dark:text-[#E8F3EC]">
                    Daftar pesanan masih kosong
                  </p>
                  <p className="mt-1 text-sm text-[#4B5563] dark:text-[#A3B8AC] max-w-xs">
                    Klik tombol &ldquo;+ Daftar&rdquo; pada produk yang kamu inginkan untuk
                    menggabungkan pesanan.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3.5">
                  {cartWithResolvedPrices.map(
                    ({ product, quantity, unitPrice, pricing }) => (
                      <li
                        key={product.id}
                        className="rounded-xl border border-[#E2E8E2] dark:border-[#263B30] bg-white dark:bg-[#18261F] p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#1B4332] dark:text-[#F3F6F3]">
                              {product.name}
                            </p>
                            <p className="mt-0.5 font-mono-tabular text-xs text-[#4B5563] dark:text-[#A3B8AC]">
                              {formatRupiah(unitPrice)} / pcs
                              {pricing.discountPercent > 0
                                ? ` (Diskon ${pricing.discountPercent}%)`
                                : ''}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(product.id)}
                            aria-label={`Hapus ${product.name}`}
                            className="p-1.5 text-[#6B7280] hover:text-[#B8563A] dark:text-[#9CB3A6] dark:hover:text-[#E4886A]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center gap-1 rounded-lg border border-[#DCE4DC] dark:border-[#263B30] p-0.5">
                            <button
                              type="button"
                              onClick={() => updateQty(product.id, -1)}
                              aria-label={`Kurangi jumlah ${product.name}`}
                              className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-[#EFF4EE] dark:hover:bg-[#21342A]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="font-mono-tabular w-8 text-center text-sm font-semibold">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(product.id, 1)}
                              aria-label={`Tambah jumlah ${product.name}`}
                              className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-[#EFF4EE] dark:hover:bg-[#21342A]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="font-mono-tabular text-sm font-bold text-[#1B4332] dark:text-[#74C69D]">
                            {formatRupiah(unitPrice * quantity)}
                          </span>
                        </div>
                      </li>
                    )
                  )}
                </ul>
              )}
            </div>

            {cartWithResolvedPrices.length > 0 && (
              <div className="border-t border-[#E2E8E2] dark:border-[#263B30] bg-white dark:bg-[#101A15] p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#4B5563] dark:text-[#A3B8AC]">
                    Estimasi Subtotal
                  </span>
                  <span className="font-mono-tabular text-xl font-bold text-[#1B4332] dark:text-[#F3F6F3]">
                    {formatRupiah(totalPrice)}
                  </span>
                </div>
                <a
                  href={buildCartWhatsAppUrl(
                    cartWithResolvedPrices.map((i) => ({
                      product: i.product,
                      quantity: i.quantity,
                      unitPrice: i.unitPrice,
                    }))
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#B8563A] hover:bg-[#9F472E] dark:bg-[#D97757] dark:hover:bg-[#E4886A] px-4 py-2.5 text-sm font-semibold text-white dark:text-[#120A07] transition-colors"
                >
                  <span>Kirim Daftar Pesanan Produk</span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
