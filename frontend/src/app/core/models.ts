export interface User {
  id: number;
  fullName: string;
  email: string;
  phone?: string;
  address?: string;
  role: 'Customer' | 'Admin' | string;
}

export interface AuthResponse {
  token: string;
  expiresAt: string;
  user: User;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  productCount: number;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  type: 'Bicycle' | 'Scooter' | string;
  brand: string;
  price: number;
  discountPrice?: number | null;
  stock: number;
  color?: string;
  size?: string;
  motorType: 'None' | 'Electric' | 'Gas' | string;
  rangeKm?: number | null;
  imageUrl?: string;
  gallery?: string;
  isFeatured: boolean;
  isActive: boolean;
  categoryId: number;
  categoryName: string;
  categorySlug: string;
  finalPrice: number;
}

export interface PagedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CheckoutRequest {
  recipientName: string;
  phone: string;
  address: string;
  city?: string;
  postalCode?: string;
  notes?: string;
  paymentMethod: string;
  items: { productId: number; quantity: number }[];
}

export interface OrderItem {
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
  imageUrl?: string;
}

export interface Payment {
  id: number;
  amount: number;
  status: string;
  method: string;
  gateway?: string;
  authority?: string;
  refId?: string;
  createdAt: string;
  paidAt?: string;
}

export interface Order {
  id: number;
  orderNumber: string;
  status: string;
  subtotal: number;
  shippingCost: number;
  total: number;
  recipientName: string;
  phone: string;
  address: string;
  city?: string;
  postalCode?: string;
  notes?: string;
  trackingCode?: string;
  adminNote?: string;
  createdAt: string;
  paidAt?: string;
  shippedAt?: string;
  deliveredAt?: string;
  items: OrderItem[];
  payment?: Payment;
  customer?: User;
}

export interface PaymentStartResponse {
  orderId: number;
  orderNumber: string;
  authority: string;
  paymentUrl: string;
  amount: number;
}

export interface PaymentVerifyResponse {
  success: boolean;
  message: string;
  refId?: string;
  orderNumber: string;
  status: string;
}

export interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  processingOrders: number;
  shippedOrders: number;
  deliveredOrders: number;
  totalRevenue: number;
  totalProducts: number;
  totalCustomers: number;
  lowStockProducts: number;
  recentOrders: { id: number; orderNumber: string; customerName: string; total: number; status: string; createdAt: string }[];
}

export interface LandingStatItem {
  value: string;
  label: string;
}

export interface LandingFeatureItem {
  icon: string;
  title: string;
  text: string;
}

export interface LandingContent {
  badge: string;
  heroTitle: string;
  heroHighlight: string;
  heroAfter: string;
  heroSubtitle: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  heroImageUrl: string;
  primaryColor: string;
  accentColor: string;
  bgColor: string;
  stats: LandingStatItem[];
  featuresTitle: string;
  featuresSubtitle: string;
  features: LandingFeatureItem[];
  impactBadge: string;
  impactTitle: string;
  impactText: string;
  impactItems: LandingFeatureItem[];
  stepsTitle: string;
  steps: LandingFeatureItem[];
  ctaTitle: string;
  ctaHighlight: string;
  ctaText: string;
}

export interface LandingTemplateInfo {
  key: string;
  name: string;
  description: string;
  badgeText: string;
}

export interface LandingPublic {
  template: string;
  content: LandingContent;
  updatedAt?: string | null;
}

export interface AdminLanding {
  activeTemplate: string;
  templates: Record<string, LandingContent>;
  availableTemplates: LandingTemplateInfo[];
  updatedAt?: string | null;
}
