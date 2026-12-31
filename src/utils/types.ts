export interface Category {
  _id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  displayOrder: number;
  isActive: boolean;
  productCount?: number;
  source?: string;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  sku: string | null;
  category: Category | string;
  price: number;
  description: string;
  contents: string[];
  dimensions: string;
  images: string[];
  gstPercentage: number;
  gstIncluded: boolean;
  deliveryCharges: string;
  customisable: boolean;
  isFeatured: boolean;
  isAvailable: boolean;
  isActive: boolean;
  source?: string;
  needsVerification?: boolean;
  verificationNotes?: string;
  isIllustrativeImage?: boolean;
  imageNote?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface Enquiry {
  _id: string;
  customerName: string;
  phone: string;
  email: string;
  productId?: string | null;
  productName?: string;
  productSku?: string;
  quantity: number;
  eventType?: string;
  eventDate?: string;
  deliveryLocation?: string;
  personalisation?: string;
  message?: string;
  status: 'New' | 'Contacted' | 'In Discussion' | 'Confirmed' | 'Completed' | 'Cancelled';
  adminNotes?: string;
  createdAt: string;
}

export interface CorporateEnquiry {
  _id: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  email: string;
  quantity: number;
  budgetPerHamper?: string;
  productCategory?: string;
  eventOccasion?: string;
  eventDate?: string;
  deliveryCity: string;
  logoRequired: boolean;
  logoUrl?: string;
  brandingRequirements?: string;
  message?: string;
  status: 'New' | 'Contacted' | 'In Discussion' | 'Confirmed' | 'Completed' | 'Cancelled';
  adminNotes?: string;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'superadmin' | 'admin';
  lastLoginAt?: string | null;
}

export interface DashboardStats {
  totalProducts: number;
  activeProducts: number;
  featuredProducts: number;
  totalCategories: number;
  flaggedProducts: number;
}
