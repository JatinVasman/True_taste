// Product data — sourced from verified packaging reference materials

export type ProductSize = '50g' | '100g' | '200g';

export const PRODUCT_SIZES: ProductSize[] = ['50g', '100g', '200g'];

export interface ProductGalleryItem {
  id: string;
  src: string;
  alt: string;
  label: string;
  badge: string;
  size?: ProductSize;
  isHero?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: 'ground' | 'whole' | 'blend' | 'combo';
  tagline: string;
  description: string;
  ingredient: string;
  spiceColor: string;
  accentColor: string;
  bgGradient: string;
  heroImage: string;
  /** Pack shots per size. Optional — combos have no pack photography yet. */
  packImage50g?: string;
  packImage100g?: string;
  packImage200g?: string;
  wholeSpices?: string[];
  /** Name this spice goes by in combo spice lists (e.g. 'Haldi'). */
  comboName?: string;
  /**
   * Spices included in a combo — shown as tags on the card and detail page.
   * For combos the selected size is the weight of EACH spice, so the total
   * pack weight is size × includedSpices.length (see getPackWeight).
   */
  includedSpices?: string[];
  storageNote: string;
  packagingTagline: string;
  /** Selling price (INR) per size. Only sizes with a price are offered for sale. */
  pricing?: Partial<Record<ProductSize, number>>;
}

export const products: Product[] = [
  {
    id: '1',
    slug: 'red-chilli-powder',
    comboName: 'Red Chili',
    name: 'Red Chilli Powder',
    category: 'ground',
    tagline: 'Pure Goodness in Every Pinch',
    description:
      'Vibrant and aromatic, our Red Chilli Powder is stone-ground from the finest whole red chillies. Its deep crimson hue and rich heat add character to everything from curries to marinades.',
    ingredient: '100% Pure Red Chilli',
    spiceColor: '#C0392B',
    accentColor: '#E74C3C',
    bgGradient: 'from-red-50 to-amber-50',
    heroImage: '/images/scenes/red-chilli.jpg',
    packImage50g: '/images/Red Chilli -50.png',
    packImage100g: '/images/Red-Chill-100g.png',
    packImage200g: '/images/Red-Chilli 200g.png',
    storageNote: 'Store in a cool, dry place away from direct sunlight. Keep the container tightly closed after every use.',
    packagingTagline: 'Pure Spices, True Love',
    pricing: { '50g': 48, '100g': 96, '200g': 186 },
  },
  {
    id: '2',
    slug: 'turmeric-powder',
    comboName: 'Haldi',
    name: 'Turmeric Powder',
    category: 'ground',
    tagline: 'Pure Goodness in Every Pinch',
    description:
      'Sun-kissed and golden, our Turmeric Powder is ground from premium whole turmeric roots. Its warm, earthy aroma and distinctive colour make it an essential cornerstone of Indian cooking.',
    ingredient: '100% Pure Turmeric',
    spiceColor: '#F39C12',
    accentColor: '#F1C40F',
    bgGradient: 'from-yellow-50 to-amber-50',
    heroImage: '/images/scenes/turmeric.jpg',
    packImage50g: '/images/Turmaric-50g.png',
    packImage100g: '/images/Turmaric-100g.png',
    packImage200g: '/images/Turmaric-200g.png',
    storageNote: 'Store in a cool, dry place away from direct sunlight. Keep the container tightly closed after every use.',
    packagingTagline: 'Pure Spices, True Love',
    pricing: { '50g': 47, '100g': 94, '200g': 189 },
  },
  {
    id: '3',
    slug: 'dhaniya-powder',
    comboName: 'Dhaniya',
    name: 'Dhaniya Powder',
    category: 'ground',
    tagline: 'Pure Goodness in Every Pinch',
    description:
      'Warm, earthy and subtly citrusy — our Dhaniya Powder is milled from whole coriander seeds. It forms the aromatic backbone of countless Indian recipes, delivering layered flavour with every pinch.',
    ingredient: '100% Pure Dhaniya',
    spiceColor: '#7D6608',
    accentColor: '#9A7D0A',
    bgGradient: 'from-green-50 to-lime-50',
    heroImage: '/images/scenes/dhaniya.jpg',
    packImage50g: '/images/Dhaniya Powder 50g.png',
    packImage100g: '/images/Dhaniya Powder 100g.png',
    packImage200g: '/images/Dhaniya Powder 200g.png',
    storageNote: 'Store in a cool, dry place away from direct sunlight. Keep the container tightly closed after every use.',
    packagingTagline: 'Pure Spices, True Love',
    pricing: { '50g': 47, '100g': 94, '200g': 189 },
  },
  {
    id: '4',
    slug: 'jeera-whole',
    comboName: 'Jeera',
    name: 'Jeera Whole',
    category: 'whole',
    tagline: 'Pure Goodness in Every Pinch',
    description:
      'Slender and intensely fragrant, our Whole Jeera (cumin seeds) are handpicked for uniform size and maximum aroma. Use whole for tempering or coarsely grind to unlock their warm, nutty depth.',
    ingredient: '100% Pure Jeera',
    spiceColor: '#6E2F1A',
    accentColor: '#873B20',
    bgGradient: 'from-stone-50 to-amber-50',
    heroImage: '/images/scenes/jeera.jpg',
    packImage50g: '/images/Jeera-50g.png',
    packImage100g: '/images/Jeera-100g.png',
    packImage200g: '/images/Jeera-200g.png',
    storageNote: 'Store in a cool, dry place away from direct sunlight. Keep the container tightly closed after every use.',
    packagingTagline: 'Pure Spices, True Love',
    pricing: { '50g': 48, '100g': 96, '200g': 186 },
  },
  {
    id: '5',
    slug: 'garam-masala-powder',
    comboName: 'Garam Masala',
    name: 'Garam Masala Powder',
    category: 'blend',
    tagline: 'Pure Goodness in Every Pinch',
    description:
      'A masterfully crafted blend of whole spices — cinnamon, cardamom, cloves, star anise and more — slow-roasted and ground to perfection. This is the finishing touch that elevates every Indian dish.',
    ingredient: '100% Pure Garam Masala',
    spiceColor: '#784212',
    accentColor: '#935116',
    bgGradient: 'from-amber-50 to-orange-50',
    heroImage: '/images/scenes/garam-masala.jpg',
    packImage50g: '/images/Garam Masala-50.png',
    packImage100g: '/images/Garam Masala-100g.png',
    packImage200g: '/images/Garam Masala-200g.png',
    wholeSpices: ['Cinnamon', 'Cardamom', 'Star Anise', 'Cloves', 'Black Pepper'],
    storageNote: 'Store in a cool, dry place away from direct sunlight. Keep the container tightly closed after every use.',
    packagingTagline: 'Pure Spices, True Love',
  },
  // ── Daily Use Masala Combos ────────────────────────────────────────────
  // heroImage scenes are composed from the real pack photos by
  // scripts/compose_scenes.py (see docs/image-prompts.md).
  {
    id: '6',
    slug: 'daily-use-masala-combo',
    name: 'Daily Use Masala Combo for Kitchen',
    category: 'combo',
    tagline: 'Pure Goodness in Every Pinch',
    description:
      'All five of your everyday kitchen spices in one combo — Jeera, Haldi, Red Chili, Dhaniya and Garam Masala. Everything you need for daily dals, sabzis and curries.',
    ingredient: '100% Pure Spices',
    spiceColor: '#8E3B1F',
    accentColor: '#A04000',
    bgGradient: 'from-amber-50 to-orange-50',
    heroImage: '/images/scenes/combo-daily-use.jpg',
    includedSpices: ['Jeera', 'Haldi', 'Red Chili', 'Dhaniya', 'Garam Masala'],
    storageNote: 'Store in a cool, dry place away from direct sunlight. Keep the container tightly closed after every use.',
    packagingTagline: 'Pure Spices, True Love',
    pricing: { '50g': 350, '100g': 499, '200g': 799 },
  },
  {
    id: '7',
    slug: 'jeera-haldi-combo',
    name: 'Jeera + Haldi Combo',
    category: 'combo',
    tagline: 'Pure Goodness in Every Pinch',
    description:
      'The two spices every tadka starts with — aromatic Jeera and golden Haldi, packed together for your daily cooking.',
    ingredient: '100% Pure Spices',
    spiceColor: '#B9770E',
    accentColor: '#D68910',
    bgGradient: 'from-yellow-50 to-amber-50',
    heroImage: '/images/scenes/combo-jeera-haldi.jpg',
    includedSpices: ['Jeera', 'Haldi'],
    storageNote: 'Store in a cool, dry place away from direct sunlight. Keep the container tightly closed after every use.',
    packagingTagline: 'Pure Spices, True Love',
    pricing: { '100g': 159, '200g': 249 },
  },
  {
    id: '8',
    slug: 'jeera-haldi-red-chili-combo',
    name: 'Jeera + Haldi + Red Chili Combo',
    category: 'combo',
    tagline: 'Pure Goodness in Every Pinch',
    description:
      'The everyday trio of Jeera, Haldi and Red Chili in one combo — ready for your dals, sabzis and curries.',
    ingredient: '100% Pure Spices',
    spiceColor: '#A93226',
    accentColor: '#C0392B',
    bgGradient: 'from-red-50 to-amber-50',
    heroImage: '/images/scenes/combo-jeera-haldi-red-chili.jpg',
    includedSpices: ['Jeera', 'Haldi', 'Red Chili'],
    storageNote: 'Store in a cool, dry place away from direct sunlight. Keep the container tightly closed after every use.',
    packagingTagline: 'Pure Spices, True Love',
    pricing: { '100g': 229, '200g': 399 },
  },
  {
    id: '9',
    slug: 'jeera-haldi-red-chili-dhaniya-combo',
    name: 'Jeera + Haldi + Red Chili + Dhaniya Combo',
    category: 'combo',
    tagline: 'Pure Goodness in Every Pinch',
    description:
      'Four kitchen essentials in one combo — Jeera, Haldi, Red Chili and Dhaniya, together for your everyday cooking.',
    ingredient: '100% Pure Spices',
    spiceColor: '#7E5109',
    accentColor: '#9A7D0A',
    bgGradient: 'from-green-50 to-amber-50',
    heroImage: '/images/scenes/combo-jeera-haldi-red-chili-dhaniya.jpg',
    includedSpices: ['Jeera', 'Haldi', 'Red Chili', 'Dhaniya'],
    storageNote: 'Store in a cool, dry place away from direct sunlight. Keep the container tightly closed after every use.',
    packagingTagline: 'Pure Spices, True Love',
    pricing: { '100g': 299, '200g': 449 },
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/**
 * Sizes a product is offered in. Products with pricing offer only the priced
 * sizes; products without pricing (enquiry-only) list all standard sizes.
 */
export function getAvailableSizes(product: Product): ProductSize[] {
  if (!product.pricing) return PRODUCT_SIZES;
  return PRODUCT_SIZES.filter((s) => typeof product.pricing?.[s] === 'number');
}

/** Default size to pre-select: 100g when offered, otherwise the first available. */
export function getDefaultSize(product: Product): ProductSize {
  const sizes = getAvailableSizes(product);
  return sizes.includes('100g') ? '100g' : sizes[0];
}

function formatGrams(grams: number): string {
  return grams >= 1000 && grams % 1000 === 0 ? `${grams / 1000}kg` : `${grams}g`;
}

/**
 * Total pack weight shown to customers. For combos the size is per spice,
 * e.g. 100g × 5 spices → "500g". Single spices return the size unchanged.
 */
export function getPackWeight(product: Product, size: ProductSize): string {
  const count = product.includedSpices?.length ?? 0;
  if (count < 2) return size;
  return formatGrams(parseInt(size, 10) * count);
}

/** Per-spice breakdown for combos, e.g. "5 × 100g"; undefined for single spices. */
export function getPackBreakdown(product: Product, size: ProductSize): string | undefined {
  const count = product.includedSpices?.length ?? 0;
  return count < 2 ? undefined : `${count} × ${size}`;
}

/** Full size label for carts, orders and messages, e.g. "500g (5 × 100g)" or "100g". */
export function getPackSizeLabel(product: Product, size: ProductSize): string {
  const breakdown = getPackBreakdown(product, size);
  return breakdown ? `${getPackWeight(product, size)} (${breakdown})` : size;
}

/** getPackSizeLabel for places that only have a cart item's productId. */
export function getPackSizeLabelById(productId: string, size: ProductSize): string {
  const product = products.find((p) => p.id === productId);
  return product ? getPackSizeLabel(product, size) : size;
}

export function getPackImage(product: Product, size: ProductSize): string | undefined {
  const map: Record<ProductSize, string | undefined> = {
    '50g': product.packImage50g,
    '100g': product.packImage100g,
    '200g': product.packImage200g,
  };
  return map[size];
}

export function getProductGalleryItems(product: Product): ProductGalleryItem[] {
  const items: ProductGalleryItem[] = [
    {
      id: `${product.slug}-hero`,
      src: product.heroImage,
      alt: `${product.name} — Pure Spice Visual`,
      label: 'Spice Overview',
      badge: 'Spice',
      isHero: true,
    },
  ];

  // Combos: show the real pack of every included spice
  for (const spice of product.includedSpices ?? []) {
    const single = products.find((p) => p.comboName === spice);
    if (!single?.packImage100g) continue;
    items.push({
      id: `${product.slug}-${single.slug}`,
      src: single.packImage100g,
      alt: `${single.name} — included in ${product.name}`,
      label: single.name,
      badge: 'Inside',
    });
  }

  for (const size of getAvailableSizes(product)) {
    const src = getPackImage(product, size);
    if (!src) continue;
    items.push({
      id: `${product.slug}-${size}`,
      src,
      alt: `${product.name} — ${size} Packaging`,
      label: `${size} Pack`,
      badge: size,
      size,
    });
  }

  return items;
}

export type ProductCategory = 'all' | 'ground' | 'whole' | 'blend' | 'combo';

export const CATEGORY_LABELS: Record<Product['category'], string> = {
  ground: 'Ground',
  whole: 'Whole',
  blend: 'Blend',
  combo: 'Combo',
};
