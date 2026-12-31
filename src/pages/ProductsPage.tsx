import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { api } from '../services/api';
import type { Category, Pagination, Product } from '../utils/types';
import { ProductCard } from '../components/products/ProductCard';
import { EnquiryModal } from '../components/products/EnquiryModal';

export const ProductsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    total: 0,
    page: 1,
    limit: 12,
    totalPages: 0,
  });
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');
  const [enquiryProduct, setEnquiryProduct] = useState<Product | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || 'all';
  const sort = searchParams.get('sort') || 'featured';
  const featured = searchParams.get('featured') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const page = Number(searchParams.get('page') || 1);

  const [searchInput, setSearchInput] = useState(search);

  useEffect(() => {
    api
      .get('/categories')
      .then((res) => setCategories(res.data.categories || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setApiError('');
      try {
        const { data } = await api.get('/products', {
          params: {
            search: search || undefined,
            category: category !== 'all' ? category : undefined,
            sort,
            featured: featured === 'true' ? 'true' : undefined,
            maxPrice: maxPrice || undefined,
            page,
            limit: 12,
          },
        });
        setProducts(data.products || []);
        setPagination(
          data.pagination || { total: 0, page: 1, limit: 12, totalPages: 0 }
        );
      } catch {
        setApiError(
          'Unable to load catalogue products. Ensure the Express API server and MongoDB Atlas are connected and seeded.'
        );
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [search, category, sort, featured, maxPrice, page]);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') next.delete(key);
    else next.set(key, value);
    if (key !== 'page') next.delete('page');
    setSearchParams(next);
  };

  const clearFilters = () => {
    setSearchInput('');
    setSearchParams({});
  };

  return (
    <div className="bg-ivory py-14 sm:py-16">
      <div className="luxury-container">
        <div className="border-b border-beige pb-8">
          <p className="section-eyebrow">Verified PDF Catalogue</p>
          <h1 className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-5xl">
            Our Gifting Collection
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-darkbrown/75 sm:text-base">
            Every hamper listed below is retrieved directly from MongoDB and sourced from the
            original Scrumpts Gifting catalogue. All prices exclude 5% GST and location-based
            delivery charges.
          </p>
        </div>

        {/* Filters */}
        <div className="mt-8 grid gap-4 rounded-2xl border border-beige bg-champagne/55 p-4 md:grid-cols-12 md:p-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateParam('search', searchInput.trim());
            }}
            className="relative md:col-span-4"
          >
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-darkbrown/45" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search name, SKU, or contents…"
              className="luxury-input !pl-10"
            />
          </form>

          <select
            value={category}
            onChange={(e) => updateParam('category', e.target.value)}
            className="luxury-input md:col-span-3"
            aria-label="Filter by category"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>

          <select
            value={maxPrice}
            onChange={(e) => updateParam('maxPrice', e.target.value)}
            className="luxury-input md:col-span-2"
            aria-label="Filter by maximum price"
          >
            <option value="">Any Price</option>
            <option value="350">Under ₹350</option>
            <option value="500">Under ₹500</option>
            <option value="750">Under ₹750</option>
            <option value="1000">Under ₹1,000</option>
            <option value="1500">Under ₹1,500</option>
          </select>

          <select
            value={sort}
            onChange={(e) => updateParam('sort', e.target.value)}
            className="luxury-input md:col-span-3"
            aria-label="Sort products"
          >
            <option value="featured">Featured First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="name_asc">Name: A to Z</option>
            <option value="newest">Newest Added</option>
          </select>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-darkbrown/70">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <SlidersHorizontal className="h-3.5 w-3.5 text-gold-dark" />
              {pagination.total} hampers found
            </span>
            <label className="inline-flex cursor-pointer items-center gap-1.5">
              <input
                type="checkbox"
                checked={featured === 'true'}
                onChange={(e) => updateParam('featured', e.target.checked ? 'true' : '')}
                className="accent-burgundy"
              />
              Featured only
            </label>
          </div>
          {(search || category !== 'all' || maxPrice || featured === 'true') && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-burgundy hover:underline"
            >
              <X className="h-3.5 w-3.5" /> Clear Filters
            </button>
          )}
        </div>

        {apiError ? (
          <div className="mt-10 rounded-2xl border border-beige bg-champagne/40 p-10 text-center">
            <p className="font-serif text-xl text-burgundy">Catalogue Temporarily Unavailable</p>
            <p className="mt-2 text-sm text-darkbrown/75">{apiError}</p>
          </div>
        ) : loading ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-96 animate-pulse rounded-2xl bg-champagne" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-beige bg-champagne/40 p-12 text-center">
            <p className="font-serif text-2xl text-burgundy">No Matching Hampers Found</p>
            <p className="mt-2 text-sm text-darkbrown/75">
              Try adjusting your search or clearing active filters.
            </p>
            <button type="button" onClick={clearFilters} className="btn-secondary mt-5">
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product, idx) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  index={idx}
                  onEnquire={(p) => {
                    setEnquiryProduct(p);
                    setEnquiryOpen(true);
                  }}
                />
              ))}
            </div>

            {pagination.totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-2">
                {Array.from({ length: pagination.totalPages }).map((_, i) => {
                  const pNum = i + 1;
                  return (
                    <button
                      key={pNum}
                      type="button"
                      onClick={() => updateParam('page', String(pNum))}
                      className={`h-10 w-10 rounded-full text-sm font-medium transition-colors ${
                        pNum === pagination.page
                          ? 'bg-burgundy text-ivory'
                          : 'border border-beige bg-ivory text-darkbrown hover:bg-champagne'
                      }`}
                    >
                      {pNum}
                    </button>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      <EnquiryModal
        product={enquiryProduct}
        open={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
};
