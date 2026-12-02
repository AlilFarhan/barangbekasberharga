import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND_NAME,
  CONSULTATION_PACKAGES,
  ECO_PRODUCTS,
  EDUCATION_GUIDES,
} from '../data/content.ts';
import {
  buildCartWhatsAppUrl,
  buildProductWhatsAppUrl,
  calculateAnnualImpact,
  filterGuidesByCategory,
  formatRupiah,
} from './zeroWaste.ts';
import {
  adjustProductPrice,
  MAX_DISCOUNT_PERCENT,
  MIN_PRODUCT_PRICE,
  resolveProductPrice,
} from './pricing.ts';
import { isNightHour, resolveEffectiveTheme } from './theme.ts';

test('brand identity and 7-product catalog include jelantah aromatherapy candle', () => {
  assert.equal(BRAND_NAME, 'Barang Bekas Barang Berharga');
  assert.equal(ECO_PRODUCTS.length, 7);
  const candle = ECO_PRODUCTS.find((p) => p.id === 'lilin-aromaterapi-jelantah');
  assert.ok(candle, 'Jelantah aromatherapy candle product should exist');
  assert.equal(candle.name, 'Minyak Jelantah Jadi Lilin Aromaterapi Mewah');
  assert.equal(candle.price, 65000);
  assert.ok(candle.imageUrl && candle.imageUrl.includes('product_jelantah_candle'));
  assert.ok(
    CONSULTATION_PACKAGES.every((pkg) => pkg.botPrompt.length > 10),
    'All consultation packages should route directly to Bot Lestari'
  );
});

test('formatRupiah formats IDR amounts cleanly', () => {
  assert.equal(formatRupiah(45000), 'Rp 45.000');
  assert.equal(formatRupiah(145000), 'Rp 145.000');
  assert.equal(formatRupiah(0), 'Rp 0');
  assert.equal(formatRupiah(-500), 'Rp 0');
});

test('resolveProductPrice handles price increases, decreases, discounts, and clamping', () => {
  // Normal price
  const base = resolveProductPrice(65000);
  assert.equal(base.finalPrice, 65000);
  assert.equal(base.trend, 'same');
  assert.equal(base.priceDelta, 0);
  assert.equal(base.savingsAmount, 0);

  // Price increase (Harga Naik)
  const higher = resolveProductPrice(45000, {
    currentPrice: adjustProductPrice(45000, 5000),
    discountPercent: 0,
  });
  assert.equal(higher.currentPrice, 50000);
  assert.equal(higher.finalPrice, 50000);
  assert.equal(higher.trend, 'up');
  assert.equal(higher.priceDelta, 5000);

  // Price decrease + 20% discount
  const lowerDiscounted = resolveProductPrice(65000, {
    currentPrice: adjustProductPrice(65000, -5000), // 60000
    discountPercent: 20,
  });
  assert.equal(lowerDiscounted.currentPrice, 60000);
  assert.equal(lowerDiscounted.trend, 'down');
  assert.equal(lowerDiscounted.priceDelta, -5000);
  assert.equal(lowerDiscounted.discountPercent, 20);
  assert.equal(lowerDiscounted.savingsAmount, 12000);
  assert.equal(lowerDiscounted.finalPrice, 48000);

  // Clamping edge cases
  const clamped = resolveProductPrice(50000, {
    currentPrice: -2000,
    discountPercent: 150,
  });
  assert.equal(clamped.currentPrice, MIN_PRODUCT_PRICE);
  assert.equal(clamped.discountPercent, MAX_DISCOUNT_PERCENT);
  assert.equal(clamped.finalPrice, 100);
});

test('calculateAnnualImpact sums selected habits and scales by household size', () => {
  const single = calculateAnnualImpact(['tumbler', 'totebag'], 1);
  assert.equal(single.selectedCount, 2);
  assert.equal(single.annualKg, 23);
  assert.equal(single.annualItems, 785);

  const family = calculateAnnualImpact(['tumbler', 'totebag'], 3);
  assert.equal(family.annualKg, 69);
  assert.equal(family.annualItems, 2355);

  const empty = calculateAnnualImpact([], 2);
  assert.equal(empty.annualKg, 0);
  assert.equal(empty.selectedCount, 0);
});

test('filterGuidesByCategory filters accurately and returns all for Semua', () => {
  const all = filterGuidesByCategory(EDUCATION_GUIDES, 'Semua');
  assert.equal(all.length, EDUCATION_GUIDES.length);

  const upcycling = filterGuidesByCategory(EDUCATION_GUIDES, 'Kreasi Barang Bekas');
  assert.ok(upcycling.length >= 2);
  assert.ok(upcycling.every((g) => g.category === 'Kreasi Barang Bekas'));
});

test('buildProductWhatsAppUrl and buildCartWhatsAppUrl encode discounted prices & new brand', () => {
  const candle = ECO_PRODUCTS[0];
  const discounted = resolveProductPrice(candle.price, {
    currentPrice: 60000,
    discountPercent: 20,
  });
  const url = buildProductWhatsAppUrl(candle, discounted, 2);
  assert.ok(url.startsWith('https://wa.me/6281200000000?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Barang Bekas Barang Berharga'));
  assert.ok(decoded.includes('Minyak Jelantah Jadi Lilin Aromaterapi Mewah'));
  assert.ok(decoded.includes('Diskon 20%'));
  assert.ok(decoded.includes('Rp 96.000'));

  const cartUrl = buildCartWhatsAppUrl([
    { product: candle, quantity: 1, unitPrice: 48000 },
    { product: ECO_PRODUCTS[1], quantity: 2, unitPrice: 50000 },
  ]);
  const decodedCart = decodeURIComponent(cartUrl.split('?text=')[1]);
  assert.ok(decodedCart.includes('Barang Bekas Barang Berharga'));
  assert.ok(decodedCart.includes('Rp 148.000'));
});

test('automatic dark mode resolves by system preference, night schedule, and manual override', () => {
  assert.equal(isNightHour(20), true);
  assert.equal(isNightHour(5), true);
  assert.equal(isNightHour(10), false);

  const autoNight = resolveEffectiveTheme('auto', false, 21);
  assert.equal(autoNight.resolved, 'dark');
  assert.equal(autoNight.reason, 'schedule');

  const autoSystemDark = resolveEffectiveTheme('auto', true, 12);
  assert.equal(autoSystemDark.resolved, 'dark');
  assert.equal(autoSystemDark.reason, 'system');

  const autoDayLight = resolveEffectiveTheme('auto', false, 13);
  assert.equal(autoDayLight.resolved, 'light');
  assert.equal(autoDayLight.reason, 'schedule');

  const manualLight = resolveEffectiveTheme('light', true, 23);
  assert.equal(manualLight.resolved, 'light');
  assert.equal(manualLight.reason, 'manual');
});
