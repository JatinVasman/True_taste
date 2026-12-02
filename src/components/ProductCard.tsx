'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  CATEGORY_LABELS,
  getAvailableSizes,
  getDefaultSize,
  getPackSizeLabel,
  getPackWeight,
  type Product,
} from '@/lib/products';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { buildProductWhatsAppMessage, redirectToWhatsApp } from '@/lib/whatsapp';

interface ProductCardProps {
  product: Product;
  variant?: 'featured' | 'standard' | 'compact';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function ProductCard({
  product,
  variant = 'standard',
  size,
  className = '',
}: ProductCardProps) {
  const isFeatured = variant === 'featured' || size === 'lg';
  const isCompact = variant === 'compact' || size === 'sm';

  function handleQuickOrder(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = getDefaultSize(product);
    const unitPrice = product.pricing?.[defaultSize];
    if (!unitPrice) {
      redirectToWhatsApp(`Hello Delhi Wally! 👋 I would like to enquire about ordering *${product.name}*.`);
      return;
    }
    const message = buildProductWhatsAppMessage({
      name: product.name,
      size: getPackSizeLabel(product, defaultSize),
      quantity: 1,
      unitPrice,
      slug: product.slug,
    });
    redirectToWhatsApp(message);
  }

  return (
    <Link
      href={`/products/${product.slug}`}
      aria-label={`Discover ${product.name}`}
      className={`group block product-card ${className}`}
    >
      {/* Image */}
      <div
        className="relative overflow-hidden"
        style={{
          aspectRatio: isFeatured ? '3/4' : isCompact ? '5/4' : '4/3',
          background: `linear-gradient(145deg, ${product.spiceColor}08 0%, #f2e6c9 100%)`,
        }}
      >
        <Image
          src={product.heroImage}
          alt={`${product.name} — premium Indian spice`}
          fill
          className="object-cover card-img"
          sizes={
            isFeatured
              ? '(max-width: 768px) 100vw, 45vw'
              : '(max-width: 640px) 100vw, 33vw'
          }
        />

        {/* Subtle gradient overlay at bottom for text legibility */}
        <div
          className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, rgba(255,248,239,0.6) 0%, transparent 100%)',
          }}
        />

        {/* Category tag — top left */}
        <div className="absolute top-4 left-4">
          <span
            className="font-lato font-bold uppercase tracking-[0.14em] rounded-full px-3 py-1 text-[0.55rem]"
            style={{
              background: 'rgba(255,248,239,0.85)',
              backdropFilter: 'blur(8px)',
              color: '#2E5E2E',
              border: '1px solid rgba(46,94,46,0.12)',
            }}
          >
            {CATEGORY_LABELS[product.category]}
          </span>
        </div>

        {/* Spice accent dot — bottom right */}
        <div
          className="absolute bottom-4 right-4 w-3 h-3 rounded-full opacity-70"
          style={{ background: product.spiceColor }}
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className={`${isFeatured ? 'p-7' : 'p-5'}`}>
        {/* Product name — PRIMARY hierarchy */}
        <h3
          className="font-playfair font-bold text-[#2E5E2E] leading-tight mb-1.5 group-hover:text-[#1e3e1e] transition-colors duration-200"
          style={{ fontSize: isFeatured ? '1.6rem' : isCompact ? '1.05rem' : '1.25rem' }}
        >
          {product.name}
        </h3>

        {/* Ingredient — SECONDARY, smaller */}
        <p
          className="font-lato font-bold uppercase tracking-[0.14em] mb-3"
          style={{ fontSize: '0.6rem', color: product.spiceColor, opacity: 0.85 }}
        >
          {product.ingredient}
        </p>

        {/* Included spices — combos only */}
        {product.includedSpices && product.includedSpices.length > 0 && (
          <ul className="flex flex-wrap gap-1.5 mb-4" aria-label="Included spices">
            {product.includedSpices.map((spice) => (
              <li
                key={spice}
                className="font-lato font-bold tracking-wider rounded-full"
                style={{
                  fontSize: '0.58rem',
                  padding: '0.25rem 0.6rem',
                  background: `${product.spiceColor}10`,
                  border: `1px solid ${product.spiceColor}26`,
                  color: product.spiceColor,
                }}
              >
                {spice}
              </li>
            ))}
          </ul>
        )}

        {isFeatured && (
          <p className="font-lato text-[#7a6b4e] text-sm leading-relaxed mb-5 line-clamp-2">
            {product.description}
          </p>
        )}

        {/* Divider */}
        <div
          className="mb-4"
          style={{
            height: '1px',
            background: `linear-gradient(90deg, ${product.spiceColor}20, transparent)`,
          }}
        />

        {/* Size pills + CTA row */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex gap-1.5">
            {getAvailableSizes(product).map((s) => (
              <span
                key={s}
                className="font-lato font-bold tracking-wider rounded-full"
                style={{
                  fontSize: '0.58rem',
                  padding: '0.25rem 0.6rem',
                  border: '1.5px solid rgba(46,94,46,0.15)',
                  color: '#7a6b4e',
                }}
              >
                {getPackWeight(product, s)}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleQuickOrder}
              title={`Order ${product.name} on WhatsApp`}
              aria-label={`Order ${product.name} on WhatsApp`}
              className="w-7 h-7 rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110 active:scale-95 shadow-sm"
              style={{
                background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
              }}
            >
              <WhatsAppIcon className="w-3.5 h-3.5 fill-white" />
            </button>

            <div
              className="flex items-center gap-1 transition-all duration-300 group-hover:gap-2"
              style={{ color: '#7AA33E', fontSize: '0.7rem', fontFamily: 'Lato, sans-serif', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}
            >
              <span>View</span>
              <ArrowRight
                className="transition-transform duration-300 group-hover:translate-x-1"
                style={{ width: '0.85rem', height: '0.85rem' }}
              />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
