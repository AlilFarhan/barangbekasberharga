import {
  BRAND_NAME,
  EcoProduct,
  EducationGuide,
  GuideCategory,
  WHATSAPP_NUMBER,
  ZERO_WASTE_HABITS,
} from '../data/content';
import { ResolvedProductPrice } from './pricing';

export interface ImpactSummary {
  annualKg: number;
  annualItems: number;
  annualCo2Kg: number;
  selectedCount: number;
  progressPercent: number;
}

export interface CartItem {
  product: EcoProduct;
  quantity: number;
  unitPrice?: number;
}

export function formatRupiah(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `Rp ${safeAmount.toLocaleString('id-ID')}`;
}

export function calculateAnnualImpact(
  selectedHabitIds: string[],
  householdSize: number
): ImpactSummary {
  const safeMultiplier = Math.max(1, Math.min(10, Math.round(householdSize || 1)));
  const idSet = new Set(selectedHabitIds);

  let baseKg = 0;
  let baseItems = 0;
  let baseCo2 = 0;
  let selectedCount = 0;

  for (const habit of ZERO_WASTE_HABITS) {
    if (idSet.has(habit.id)) {
      baseKg += habit.annualKg;
      baseItems += habit.annualItems;
      baseCo2 += habit.annualCo2Kg;
      selectedCount += 1;
    }
  }

  const annualKg = Math.round(baseKg * safeMultiplier * 10) / 10;
  const annualItems = Math.round(baseItems * safeMultiplier);
  const annualCo2Kg = Math.round(baseCo2 * safeMultiplier * 10) / 10;

  const maxSinglePersonKg = ZERO_WASTE_HABITS.reduce(
    (sum, item) => sum + item.annualKg,
    0
  );
  const progressPercent =
    maxSinglePersonKg > 0
      ? Math.min(100, Math.round((baseKg / maxSinglePersonKg) * 100))
      : 0;

  return {
    annualKg,
    annualItems,
    annualCo2Kg,
    selectedCount,
    progressPercent,
  };
}

export function filterGuidesByCategory(
  guides: EducationGuide[],
  category: GuideCategory
): EducationGuide[] {
  if (category === 'Semua') {
    return guides;
  }
  return guides.filter((guide) => guide.category === category);
}

export function buildProductWhatsAppUrl(
  product: EcoProduct,
  pricingOrQuantity?: ResolvedProductPrice | number,
  quantityArg = 1,
  phone = WHATSAPP_NUMBER
): string {
  const hasPricingObject =
    typeof pricingOrQuantity === 'object' && pricingOrQuantity !== null;
  const unitPrice = hasPricingObject
    ? pricingOrQuantity.finalPrice
    : product.price;
  const discountPercent = hasPricingObject ? pricingOrQuantity.discountPercent : 0;
  const qty = Math.max(
    1,
    Math.round(hasPricingObject ? quantityArg : (pricingOrQuantity ?? 1))
  );
  const subtotal = formatRupiah(unitPrice * qty);

  const lines = [
    `Halo ${BRAND_NAME}, saya ingin memesan produk ramah lingkungan berikut:`,
    '',
    `• Produk: ${product.name}`,
    `• Harga Satuan: ${formatRupiah(unitPrice)}${
      discountPercent > 0 ? ` (Diskon ${discountPercent}%)` : ''
    }`,
    `• Jumlah: ${qty} pcs`,
    `• Estimasi Total: ${subtotal}`,
    '',
    'Mohon info ketersediaan stok dan estimasi ongkos kirimnya. Terima kasih!',
  ];

  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildCartWhatsAppUrl(
  items: CartItem[],
  phone = WHATSAPP_NUMBER
): string {
  const validItems = items.filter((item) => item.quantity > 0);
  const grandTotal = validItems.reduce(
    (sum, item) => sum + (item.unitPrice ?? item.product.price) * item.quantity,
    0
  );

  const lines = validItems.map((item, idx) => {
    const unit = item.unitPrice ?? item.product.price;
    return `${idx + 1}. ${item.product.name} (${item.quantity}x) — ${formatRupiah(
      unit * item.quantity
    )}`;
  });

  const text = [
    `Halo ${BRAND_NAME}, saya ingin memesan beberapa produk dari Toko Hijau:`,
    '',
    ...lines,
    '',
    `Estimasi Total: ${formatRupiah(grandTotal)}`,
    'Mohon konfirmasi stok dan ongkos kirim. Terima kasih!',
  ].join('\n');

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
