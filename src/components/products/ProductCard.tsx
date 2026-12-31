import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import type { Category, Product } from '../../utils/types';
import { buildProductWhatsAppUrl, formatINR } from '../../utils/whatsapp';

interface ProductCardProps {
  product: Product;
  onEnquire?: (product: Product) => void;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onEnquire, index = 0 }) => {
  const categoryName =
    typeof product.category === 'object' && product.category
      ? (product.category as Category).name
      : 'Gift Hamper';

  const primaryImage =
    product.images?.[0] || '/images/products/dry-fruits-nutties-hamper.png';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.35) }}
      className="luxury-card group flex flex-col"
    >
      <Link
        to={`/products/${product.slug}`}
        className="relative aspect-square overflow-hidden bg-champagne"
      >
        <img
          src={primaryImage}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-darkbrown/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {product.isFeatured && (
          <span className="absolute left-3.5 top-3.5 rounded-full bg-ivory/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy shadow-sm">
            Featured
          </span>
        )}
        {product.sku && (
          <span className="absolute right-3.5 top-3.5 rounded-full border border-gold/40 bg-ivory/90 px-2.5 py-1 text-[10px] font-medium tracking-wider text-darkbrown/80">
            {product.sku}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
          {categoryName}
        </p>
        <Link to={`/products/${product.slug}`} className="mt-1.5">
          <h3 className="line-clamp-2 font-serif text-lg font-medium leading-snug text-darkbrown transition-colors group-hover:text-burgundy">
            {product.name}
          </h3>
        </Link>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-serif text-xl font-semibold text-burgundy">
            {formatINR(product.price)}
          </span>
          <span className="text-[11px] text-darkbrown/60">
            {product.gstIncluded
              ? 'Incl. GST'
              : `+ ${product.gstPercentage}% GST extra`}
          </span>
        </div>

        <div className="mt-5 flex items-center gap-2.5 pt-2">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border border-beige bg-champagne/60 px-3.5 py-2.5 text-xs font-medium text-darkbrown transition-colors hover:border-gold hover:bg-champagne"
          >
            View Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          {onEnquire ? (
            <button
              type="button"
              onClick={() => onEnquire(product)}
              className="inline-flex flex-1 items-center justify-center rounded-full bg-burgundy px-3.5 py-2.5 text-xs font-medium text-ivory transition-colors hover:bg-burgundy-dark"
            >
              Enquire Now
            </button>
          ) : (
            <a
              href={buildProductWhatsAppUrl(product.name, product.sku)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-burgundy px-3.5 py-2.5 text-xs font-medium text-ivory transition-colors hover:bg-burgundy-dark"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Enquire
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};
