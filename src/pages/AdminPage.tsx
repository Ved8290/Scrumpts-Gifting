import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  FolderOpen,
  LayoutDashboard,
  LogOut,
  Package,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api, getApiErrorMessage } from '../services/api';
import type { Category, DashboardStats, Product } from '../utils/types';
import { formatINR } from '../utils/whatsapp';
import { LoadingScreen } from '../components/layout/LoadingScreen';

type Tab = 'overview' | 'products' | 'categories';

const EMPTY_PROD_FORM = {
  name: '',
  sku: '',
  category: '',
  price: 0,
  description: '',
  contentsText: '',
  dimensions: '',
  images: [] as string[],
  gstPercentage: 5,
  gstIncluded: false,
  deliveryCharges: 'Extra as per location',
  customisable: true,
  isFeatured: false,
  isAvailable: true,
  isActive: true,
  needsVerification: false,
};

export const AdminPage: React.FC = () => {
  const { admin, loading: authLoading, login, logout } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<Tab>('overview');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Product table filter
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCat, setFilterCat] = useState('all');

  // Product form state
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [prodForm, setProdForm] = useState(EMPTY_PROD_FORM);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [uploadingImages, setUploadingImages] = useState(false);
  const [savingProduct, setSavingProduct] = useState(false);

  // Category form state
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [catForm, setCatForm] = useState({ name: '', description: '', image: '', isActive: true });
  const [savingCat, setSavingCat] = useState(false);

  const notify = (msg: string, isError = false) => {
    if (isError) {
      setErrorMsg(msg);
      setStatusMsg('');
    } else {
      setStatusMsg(msg);
      setErrorMsg('');
    }
  };

  const loadAll = async () => {
    setLoadingData(true);
    try {
      const [sRes, pRes, cRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/products', { params: { includeInactive: 'true', limit: 100 } }),
        api.get('/categories', { params: { includeInactive: 'true' } }),
      ]);
      const loadedCats: Category[] = cRes.data.categories || [];
      setStats(sRes.data.stats);
      setProducts(pRes.data.products || []);
      setCategories(loadedCats);
      setProdForm((prev) => ({
        ...prev,
        category: prev.category || loadedCats[0]?._id || '',
      }));
    } catch (err) {
      notify(getApiErrorMessage(err), true);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (admin) loadAll();
  }, [admin]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const catId = typeof p.category === 'object' ? p.category._id : p.category;
      if (filterCat !== 'all' && catId !== filterCat) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        (p.sku || '').toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q)
      );
    });
  }, [products, searchQuery, filterCat]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError('');
    try {
      await login(email.trim(), password);
    } catch (err) {
      setLoginError(getApiErrorMessage(err, 'Invalid email or password.'));
    } finally {
      setLoggingIn(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;
    setUploadingImages(true);
    setErrorMsg('');
    try {
      const formData = new FormData();
      Array.from(files).forEach((f) => formData.append('images', f));
      const { data } = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const uploadedUrls: string[] = (data.images || []).map((i: { url: string }) => i.url);
      setProdForm((prev) => ({
        ...prev,
        images: [...prev.images, ...uploadedUrls],
      }));
      notify(`${uploadedUrls.length} image(s) uploaded to server storage.`);
    } catch (err) {
      notify(getApiErrorMessage(err), true);
    } finally {
      setUploadingImages(false);
      e.target.value = '';
    }
  };

  const handleAddImageUrl = () => {
    const trimmed = newImageUrl.trim();
    if (!trimmed) return;
    setProdForm((prev) => ({ ...prev, images: [...prev.images, trimmed] }));
    setNewImageUrl('');
  };

  const handleRemoveImage = async (imgUrl: string) => {
    setProdForm((prev) => ({
      ...prev,
      images: prev.images.filter((url) => url !== imgUrl),
    }));
    if (imgUrl.startsWith('/uploads/products/')) {
      try {
        await api.delete('/upload', { data: { url: imgUrl } });
      } catch {
        // Non-blocking cleanup
      }
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetCategory = prodForm.category || categories[0]?._id;
    if (!targetCategory) {
      notify('Please create at least one category before adding a product.', true);
      return;
    }

    setSavingProduct(true);
    setErrorMsg('');
    setStatusMsg('');

    const payload = {
      name: prodForm.name.trim(),
      sku: prodForm.sku.trim() || null,
      category: targetCategory,
      price: Number(prodForm.price),
      description: prodForm.description.trim(),
      contents: prodForm.contentsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      dimensions: prodForm.dimensions.trim(),
      images: prodForm.images,
      gstPercentage: Number(prodForm.gstPercentage),
      gstIncluded: prodForm.gstIncluded,
      deliveryCharges: prodForm.deliveryCharges.trim() || 'Extra as per location',
      customisable: prodForm.customisable,
      isFeatured: prodForm.isFeatured,
      isAvailable: prodForm.isAvailable,
      isActive: prodForm.isActive,
      needsVerification: prodForm.needsVerification,
    };

    try {
      if (editingProductId) {
        await api.put(`/products/${editingProductId}`, payload);
        notify('Product updated in MongoDB.');
      } else {
        await api.post('/products', payload);
        notify('Product added to MongoDB.');
      }
      setEditingProductId(null);
      setProdForm({ ...EMPTY_PROD_FORM, category: categories[0]?._id || '' });
      await loadAll();
    } catch (err) {
      notify(getApiErrorMessage(err), true);
    } finally {
      setSavingProduct(false);
    }
  };

  const startEditProduct = (p: Product) => {
    setEditingProductId(p._id);
    setProdForm({
      name: p.name,
      sku: p.sku || '',
      category: typeof p.category === 'object' ? p.category._id : p.category,
      price: p.price,
      description: p.description || '',
      contentsText: (p.contents || []).join('\n'),
      dimensions: p.dimensions || '',
      images: p.images || [],
      gstPercentage: p.gstPercentage ?? 5,
      gstIncluded: Boolean(p.gstIncluded),
      deliveryCharges: p.deliveryCharges || 'Extra as per location',
      customisable: Boolean(p.customisable),
      isFeatured: Boolean(p.isFeatured),
      isAvailable: Boolean(p.isAvailable),
      isActive: Boolean(p.isActive),
      needsVerification: Boolean(p.needsVerification),
    });
    setTab('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleProductFlag = async (p: Product, field: 'isActive' | 'isFeatured') => {
    try {
      await api.put(`/products/${p._id}`, { [field]: !p[field] });
      notify(`Updated "${p.name}".`);
      await loadAll();
    } catch (err) {
      notify(getApiErrorMessage(err), true);
    }
  };

  const handleDeleteProduct = async (p: Product) => {
    if (!window.confirm(`Delete "${p.name}" from MongoDB?`)) return;
    try {
      await api.delete(`/products/${p._id}`);
      if (editingProductId === p._id) {
        setEditingProductId(null);
        setProdForm({ ...EMPTY_PROD_FORM, category: categories[0]?._id || '' });
      }
      notify(`Deleted "${p.name}".`);
      await loadAll();
    } catch (err) {
      notify(getApiErrorMessage(err), true);
    }
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingCat(true);
    try {
      if (editingCatId) {
        await api.put(`/categories/${editingCatId}`, catForm);
        notify('Category updated.');
      } else {
        await api.post('/categories', catForm);
        notify('Category created.');
      }
      setEditingCatId(null);
      setCatForm({ name: '', description: '', image: '', isActive: true });
      await loadAll();
    } catch (err) {
      notify(getApiErrorMessage(err), true);
    } finally {
      setSavingCat(false);
    }
  };

  const handleDeleteCategory = async (cat: Category) => {
    if (!window.confirm(`Delete category "${cat.name}"?`)) return;
    try {
      await api.delete(`/categories/${cat._id}`);
      notify(`Deleted category "${cat.name}".`);
      await loadAll();
    } catch (err) {
      notify(getApiErrorMessage(err), true);
    }
  };

  if (authLoading) return <LoadingScreen label="Checking admin session…" />;

  if (!admin) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-champagne/40 px-4 py-16">
        <div className="w-full max-w-md rounded-3xl border border-beige bg-ivory p-8 shadow-luxury">
          <img
            src="/brand/scrumpts-logo-monogram.svg"
            alt="Scrumpts Gifting"
            className="mx-auto h-16 w-16"
          />
          <h1 className="mt-4 text-center font-serif text-2xl font-medium text-burgundy">
            Admin Portal Sign In
          </h1>
          <p className="mt-1 text-center text-xs text-darkbrown/65">
            Manage products, prices, categories, and local image uploads.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            {loginError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                {loginError}
              </div>
            )}
            <div>
              <label className="mb-1 block text-xs font-medium">Admin Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="luxury-input"
                placeholder="admin@scrumptsgifting.com"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="luxury-input"
              />
            </div>
            <button type="submit" disabled={loggingIn} className="btn-primary w-full">
              {loggingIn ? 'Signing in…' : 'Sign In to Dashboard'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-champagne/30 py-10">
      <div className="luxury-container">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-beige bg-ivory px-6 py-4 shadow-soft">
          <div className="flex items-center gap-3">
            <img src="/brand/scrumpts-logo-icon.svg" alt="" className="h-10 w-10" />
            <div>
              <h1 className="font-serif text-xl font-medium text-burgundy">
                Scrumpts Gifting Admin
              </h1>
              <p className="text-xs text-darkbrown/65">
                Signed in as {admin.name} • Direct WhatsApp enquiries enabled
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadAll}
              disabled={loadingData}
              className="btn-gold !px-4 !py-2 !text-xs"
            >
              {loadingData ? 'Refreshing…' : 'Refresh'}
            </button>
            <button type="button" onClick={logout} className="btn-secondary !px-4 !py-2 !text-xs">
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>

        {/* Alerts */}
        {statusMsg && (
          <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-gold/50 bg-ivory px-4 py-3 text-xs text-burgundy">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-gold-dark" />
              {statusMsg}
            </span>
            <button type="button" onClick={() => setStatusMsg('')}>
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
        {errorMsg && (
          <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
            <span>{errorMsg}</span>
            <button type="button" onClick={() => setErrorMsg('')}>
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {(
            [
              ['overview', 'Overview', LayoutDashboard],
              ['products', `Products (${products.length})`, Package],
              ['categories', `Categories (${categories.length})`, FolderOpen],
            ] as const
          ).map(([key, label, Icon]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium transition-colors ${
                tab === key
                  ? 'bg-burgundy text-ivory'
                  : 'border border-beige bg-ivory text-darkbrown hover:bg-champagne'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div className="mt-6 space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                ['Total Products', stats?.totalProducts ?? 0],
                ['Active Products', stats?.activeProducts ?? 0],
                ['Featured Products', stats?.featuredProducts ?? 0],
                ['Active Categories', stats?.totalCategories ?? 0],
                ['Flagged to Verify', stats?.flaggedProducts ?? 0],
              ].map(([label, val]) => (
                <div
                  key={String(label)}
                  className="rounded-2xl border border-beige bg-ivory p-6 shadow-soft"
                >
                  <p className="text-[11px] font-medium uppercase tracking-wider text-gold-dark">
                    {label}
                  </p>
                  <p className="mt-2 font-serif text-3xl font-semibold text-burgundy">{val}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-beige bg-ivory p-6 text-sm text-darkbrown/80 shadow-soft">
              <p className="font-serif text-lg text-burgundy">Customer Enquiries → Direct WhatsApp</p>
              <p className="mt-1">
                Product enquiries, corporate proposals, and contact form submissions now open
                directly in WhatsApp (<strong>+91 8591356439</strong>) with prefilled product name,
                SKU, quantity, and customer details—no database inbox clutter to manage.
              </p>
            </div>
          </div>
        )}

        {/* PRODUCTS */}
        {tab === 'products' && (
          <div className="mt-6 space-y-6">
            <form
              onSubmit={handleSaveProduct}
              className="rounded-2xl border border-beige bg-ivory p-6 shadow-soft"
            >
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 font-serif text-xl text-burgundy">
                  <Plus className="h-4 w-4 text-gold-dark" />
                  {editingProductId ? 'Edit Product' : 'Add New Product'}
                </h2>
                {editingProductId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProductId(null);
                      setProdForm({ ...EMPTY_PROD_FORM, category: categories[0]?._id || '' });
                    }}
                    className="text-xs text-burgundy hover:underline"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <input
                  required
                  value={prodForm.name}
                  onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })}
                  placeholder="Product Name *"
                  className="luxury-input"
                />
                <input
                  value={prodForm.sku}
                  onChange={(e) => setProdForm({ ...prodForm, sku: e.target.value })}
                  placeholder="SKU (optional)"
                  className="luxury-input"
                />
                <select
                  required
                  value={prodForm.category || categories[0]?._id || ''}
                  onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })}
                  className="luxury-input"
                >
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  required
                  min={0}
                  value={prodForm.price}
                  onChange={(e) => setProdForm({ ...prodForm, price: Number(e.target.value) })}
                  placeholder="Price (INR) *"
                  className="luxury-input"
                />
                <input
                  value={prodForm.dimensions}
                  onChange={(e) => setProdForm({ ...prodForm, dimensions: e.target.value })}
                  placeholder="Box Dimensions"
                  className="luxury-input"
                />
                <input
                  type="number"
                  min={0}
                  max={28}
                  value={prodForm.gstPercentage}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, gstPercentage: Number(e.target.value) })
                  }
                  placeholder="GST %"
                  className="luxury-input"
                />
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <textarea
                  rows={3}
                  value={prodForm.contentsText}
                  onChange={(e) => setProdForm({ ...prodForm, contentsText: e.target.value })}
                  placeholder="Contents (one item per line)"
                  className="luxury-input"
                />
                <textarea
                  rows={3}
                  value={prodForm.description}
                  onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })}
                  placeholder="Description"
                  className="luxury-input"
                />
              </div>

              {/* Local Multer Image Upload + Live Preview */}
              <div className="mt-5 rounded-xl border border-beige bg-champagne/40 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-darkbrown">
                      Product Images (Saved on Server Disk)
                    </p>
                    <p className="text-[11px] text-darkbrown/60">
                      JPEG, PNG, or WebP up to 6 MB each — stored in server/uploads/products/
                    </p>
                  </div>
                  <label className="btn-gold cursor-pointer !px-4 !py-2 !text-xs">
                    <Upload className="h-3.5 w-3.5" />
                    {uploadingImages ? 'Uploading…' : 'Upload Images'}
                    <input
                      type="file"
                      multiple
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="mt-3 flex gap-2">
                  <input
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="Or paste an image path/URL (e.g. /images/products/...)"
                    className="luxury-input flex-1 !py-2 !text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddImageUrl}
                    className="btn-secondary !px-4 !py-2 !text-xs"
                  >
                    Add URL
                  </button>
                </div>

                {prodForm.images.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-3">
                    {prodForm.images.map((img, i) => (
                      <div
                        key={img + i}
                        className="group relative h-20 w-20 overflow-hidden rounded-xl border border-beige bg-ivory"
                      >
                        <img src={img} alt="" className="h-full w-full object-cover" />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(img)}
                          aria-label="Remove image"
                          className="absolute right-1 top-1 rounded-full bg-darkbrown/80 p-1 text-ivory opacity-90 hover:bg-burgundy"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap gap-5 text-xs">
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={prodForm.isFeatured}
                    onChange={(e) => setProdForm({ ...prodForm, isFeatured: e.target.checked })}
                    className="accent-burgundy"
                  />
                  Featured
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={prodForm.isActive}
                    onChange={(e) => setProdForm({ ...prodForm, isActive: e.target.checked })}
                    className="accent-burgundy"
                  />
                  Active (Visible on Storefront)
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={prodForm.needsVerification}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, needsVerification: e.target.checked })
                    }
                    className="accent-burgundy"
                  />
                  Flag for Verification
                </label>
              </div>

              <button
                type="submit"
                disabled={savingProduct}
                className="btn-primary mt-5 !px-6 !py-2.5 !text-xs"
              >
                {savingProduct
                  ? 'Saving…'
                  : editingProductId
                  ? 'Update Product'
                  : 'Save Product'}
              </button>
            </form>

            {/* Search & Filter Bar */}
            <div className="flex flex-wrap gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-darkbrown/45" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products by name or SKU…"
                  className="luxury-input !pl-10 !py-2.5 !text-xs"
                />
              </div>
              <select
                value={filterCat}
                onChange={(e) => setFilterCat(e.target.value)}
                className="luxury-input !w-auto min-w-[180px] !py-2.5 !text-xs"
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-beige bg-ivory shadow-soft">
              <table className="w-full min-w-[760px] text-left text-xs">
                <thead className="border-b border-beige bg-champagne/60 text-darkbrown/70">
                  <tr>
                    <th className="p-4">Product</th>
                    <th className="p-4">SKU</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Visibility</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-beige/60">
                  {filteredProducts.map((p) => (
                    <tr key={p._id} className="hover:bg-champagne/25">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.images?.[0] || '/images/products/dry-fruits-nutties-hamper.png'}
                            alt=""
                            className="h-10 w-10 rounded-lg border border-beige object-cover"
                          />
                          <div>
                            <p className="font-medium text-darkbrown">{p.name}</p>
                            {p.needsVerification && (
                              <span
                                title={p.verificationNotes || 'Flagged for verification'}
                                className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] text-amber-800"
                              >
                                <AlertTriangle className="h-3 w-3" /> Verify
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-darkbrown/70">{p.sku || '—'}</td>
                      <td className="p-4 font-semibold text-burgundy">{formatINR(p.price)}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleProductFlag(p, 'isActive')}
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium ${
                              p.isActive
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-stone-100 text-stone-600'
                            }`}
                          >
                            {p.isActive ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                            {p.isActive ? 'Active' : 'Hidden'}
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleProductFlag(p, 'isFeatured')}
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium ${
                              p.isFeatured
                                ? 'bg-gold/20 text-burgundy'
                                : 'bg-stone-100 text-stone-500'
                            }`}
                          >
                            <Star className="h-3 w-3" />
                            {p.isFeatured ? 'Featured' : 'Normal'}
                          </button>
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          type="button"
                          onClick={() => startEditProduct(p)}
                          className="mr-2 rounded-lg border border-beige p-1.5 text-darkbrown hover:bg-champagne"
                          aria-label="Edit product"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(p)}
                          className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                          aria-label="Delete product"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredProducts.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-darkbrown/60">
                        No matching products found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CATEGORIES */}
        {tab === 'categories' && (
          <div className="mt-6 space-y-6">
            <form
              onSubmit={handleSaveCategory}
              className="rounded-2xl border border-beige bg-ivory p-6 shadow-soft"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl text-burgundy">
                  {editingCatId ? 'Edit Category' : 'Add Category'}
                </h2>
                {editingCatId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCatId(null);
                      setCatForm({ name: '', description: '', image: '', isActive: true });
                    }}
                    className="text-xs text-burgundy hover:underline"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <input
                  required
                  value={catForm.name}
                  onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                  placeholder="Category Name *"
                  className="luxury-input"
                />
                <input
                  value={catForm.description}
                  onChange={(e) => setCatForm({ ...catForm, description: e.target.value })}
                  placeholder="Short Description"
                  className="luxury-input"
                />
                <input
                  value={catForm.image}
                  onChange={(e) => setCatForm({ ...catForm, image: e.target.value })}
                  placeholder="Image URL (/images/products/...)"
                  className="luxury-input"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <label className="flex cursor-pointer items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={catForm.isActive}
                    onChange={(e) => setCatForm({ ...catForm, isActive: e.target.checked })}
                    className="accent-burgundy"
                  />
                  Active
                </label>
                <button type="submit" disabled={savingCat} className="btn-primary !py-2.5 !text-xs">
                  {savingCat ? 'Saving…' : editingCatId ? 'Update Category' : 'Add Category'}
                </button>
              </div>
            </form>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((cat) => (
                <div
                  key={cat._id}
                  className="flex flex-col justify-between rounded-2xl border border-beige bg-ivory p-5 shadow-soft"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-lg text-burgundy">{cat.name}</h3>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          cat.isActive
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-stone-100 text-stone-600'
                        }`}
                      >
                        {cat.isActive ? 'Active' : 'Hidden'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-darkbrown/70">{cat.description}</p>
                    <p className="mt-3 text-[11px] font-medium text-gold-dark">
                      {cat.productCount ?? 0} linked product(s)
                    </p>
                  </div>
                  <div className="mt-4 flex gap-2 border-t border-beige/60 pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCatId(cat._id);
                        setCatForm({
                          name: cat.name,
                          description: cat.description || '',
                          image: cat.image || '',
                          isActive: cat.isActive,
                        });
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="btn-secondary !px-3 !py-1.5 !text-[11px]"
                    >
                      <Pencil className="h-3 w-3" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCategory(cat)}
                      className="inline-flex items-center gap-1 rounded-full border border-red-200 px-3 py-1.5 text-[11px] text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-3 w-3" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
