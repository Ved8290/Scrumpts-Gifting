import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Info, MessageCircle, Package, Ruler, Sparkles } from 'lucide-react';
import { api } from '../services/api';
import type { Category, Product } from '../utils/types';
import { buildProductWhatsAppUrl, formatINR } from '../utils/whatsapp';
import { ProductCard } from '../components/products/ProductCard';
import { EnquiryModal } from '../components/products/EnquiryModal';
import { LoadingScreen } from '../components/layout/LoadingScreen';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const loadProduct = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.get(`/products/${slug}`);
        setProduct(data.product);
        setRelated(data.relatedProducts || []);
        setActiveImage(0);
      } catch {
        setError('This product could not be loaded from the catalogue.');
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [slug]);

  if (loading) return <LoadingScreen label="Loading hamper details…" />;

  if (error || !product) {
    return (
      <div className="luxury-container py-24 text-center">
        <h1 className="font-serif text-3xl text-burgundy">Hamper Not Found</h1>
        <p className="mt-3 text-sm text-darkbrown/75">{error}</p>
        <Link to="/products" className="btn-primary mt-6">
          Back to Collection
        </Link>
      </div>
    );
  }

  const category =
    typeof product.category === 'object' && product.category
      ? (product.category as Category)
      : null;

  const images =
    product.images?.length > 0
      ? product.images
      : ['/images/products/dry-fruits-nutties-hamper.png'];

  return (
    <div className="bg-ivory py-12 sm:py-16">
      <div className="luxury-container">
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-darkbrown/70 transition-colors hover:text-burgundy"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Collection
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          {/* Gallery */}
          <div>
            <div className="overflow-hidden rounded-3xl border border-beige bg-champagne shadow-luxury">
              <img
                src={images[activeImage]}
                alt={product.name}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>

            {images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${
                      i === activeImage ? 'border-burgundy' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {product.isIllustrativeImage && (
              <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-darkbrown/60">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark" />
                <span>
                  {product.imageNote ||
                    'AI-generated luxury illustrative representation styled around verified catalogue contents.'}
                </span>
              </p>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            {category && (
              <Link
                to={`/products?category=${category.slug}`}
                className="section-eyebrow hover:text-burgundy"
              >
                {category.name}
              </Link>
            )}

            <h1 className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl">
              {product.name}
            </h1>

            {product.sku && (
              <p className="mt-2 text-xs font-medium tracking-wider text-darkbrown/60">
                Product Code / SKU: <span className="text-darkbrown">{product.sku}</span>
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-baseline gap-3 border-y border-beige py-5">
              <span className="font-serif text-4xl font-semibold text-burgundy">
                {formatINR(product.price)}
              </span>
              <span className="text-sm text-darkbrown/70">
                {product.gstIncluded
                  ? 'Inclusive of GST'
                  : `+ ${product.gstPercentage}% GST extra`}
              </span>
              <span className="w-full text-xs text-darkbrown/65">
                Delivery charges: {product.deliveryCharges || 'Extra as per location'}
              </span>
            </div>

            {product.description && (
              <p className="mt-6 text-sm leading-relaxed text-darkbrown/85 sm:text-base">
                {product.description}
              </p>
            )}

            {product.contents?.length > 0 && (
              <div className="mt-7 rounded-2xl border border-beige bg-champagne/50 p-6">
                <h2 className="flex items-center gap-2 font-serif text-lg font-medium text-burgundy">
                  <Package className="h-4 w-4 text-gold-dark" />
                  What&apos;s Inside
                </h2>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {product.contents.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-darkbrown/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {product.dimensions && (
                <div className="rounded-xl border border-beige bg-ivory p-4">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                    <Ruler className="h-3.5 w-3.5" /> Box Dimensions
                  </p>
                  <p className="mt-1 text-sm font-medium text-darkbrown">{product.dimensions}</p>
                </div>
              )}
              <div className="rounded-xl border border-beige bg-ivory p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                  <Sparkles className="h-3.5 w-3.5" /> Customisation
                </p>
                <p className="mt-1 text-sm font-medium text-darkbrown">
                  {product.customisable
                    ? 'Available (cards, ribbons & themes)'
                    : 'Standard packaging'}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-gold/30 bg-blush/30 px-4 py-3 text-xs text-darkbrown/80">
              All products are <strong>100% eggless and alcohol-free</strong>. Minimum order quantity
              for bulk orders is <strong>10 boxes</strong>. Sample box available (courier charges
              borne by customer).
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setEnquiryOpen(true)}
                className="btn-primary flex-1 sm:flex-none"
              >
                Enquire Now
              </button>
              <a
                href={buildProductWhatsAppUrl(product.name, product.sku)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex-1 sm:flex-none"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Quotation
              </a>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-20 border-t border-beige pt-16">
            <p className="section-eyebrow">You May Also Love</p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-burgundy">Related Hampers</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item, idx) => (
                <ProductCard key={item._id} product={item} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>

      <EnquiryModal product={product} open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </div>
  );
};
