export const MIN_PRODUCT_PRICE = 1000;
export const MAX_DISCOUNT_PERCENT = 90;

export interface ProductPriceOverride {
  currentPrice: number;
  discountPercent: number;
}

export interface ResolvedProductPrice {
  basePrice: number;
  currentPrice: number;
  discountPercent: number;
  finalPrice: number;
  savingsAmount: number;
  priceDelta: number;
  trend: 'up' | 'down' | 'same';
}

export function sanitizePrice(value: number, fallbackPrice: number): number {
  if (!Number.isFinite(value)) {
    return Math.max(MIN_PRODUCT_PRICE, Math.round(fallbackPrice));
  }
  return Math.max(MIN_PRODUCT_PRICE, Math.round(value));
}

export function sanitizeDiscount(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.max(0, Math.min(MAX_DISCOUNT_PERCENT, Math.round(value)));
}

export function adjustProductPrice(currentPrice: number, delta: number): number {
  const safeBase = Number.isFinite(currentPrice) ? currentPrice : MIN_PRODUCT_PRICE;
  const safeDelta = Number.isFinite(delta) ? delta : 0;
  return Math.max(MIN_PRODUCT_PRICE, Math.round(safeBase + safeDelta));
}

export function resolveProductPrice(
  basePrice: number,
  override?: Partial<ProductPriceOverride>
): ResolvedProductPrice {
  const safeBase = sanitizePrice(basePrice, MIN_PRODUCT_PRICE);
  const currentPrice =
    override?.currentPrice !== undefined
      ? sanitizePrice(override.currentPrice, safeBase)
      : safeBase;
  const discountPercent =
    override?.discountPercent !== undefined
      ? sanitizeDiscount(override.discountPercent)
      : 0;

  const rawDiscount = Math.round((currentPrice * discountPercent) / 100);
  const finalPrice = Math.max(0, currentPrice - rawDiscount);
  const savingsAmount = Math.max(0, currentPrice - finalPrice);
  const priceDelta = currentPrice - safeBase;

  let trend: 'up' | 'down' | 'same' = 'same';
  if (priceDelta > 0) trend = 'up';
  else if (priceDelta < 0) trend = 'down';

  return {
    basePrice: safeBase,
    currentPrice,
    discountPercent,
    finalPrice,
    savingsAmount,
    priceDelta,
    trend,
  };
}
