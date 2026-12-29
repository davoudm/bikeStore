import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdminLanding, Category, DashboardStats, LandingContent, LandingPublic, Order, PagedResult, PaymentStartResponse, PaymentVerifyResponse, Product, User } from './models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  // Categories
  getCategories(): Observable<Category[]> { return this.http.get<Category[]>('/api/categories'); }
  createCategory(payload: Partial<Category>) { return this.http.post<Category>('/api/categories', payload); }
  updateCategory(id: number, payload: Partial<Category>) { return this.http.put<Category>(`/api/categories/${id}`, payload); }
  deleteCategory(id: number) { return this.http.delete<void>(`/api/categories/${id}`); }

  // Products
  getProducts(params: Record<string, any>): Observable<PagedResult<Product>> {
    let hp = new HttpParams();
    Object.entries(params).forEach(([k, v]) => { if (v !== undefined && v !== null && v !== '') hp = hp.set(k, String(v)); });
    return this.http.get<PagedResult<Product>>('/api/products', { params: hp });
  }
  getFeaturedProducts(): Observable<Product[]> { return this.http.get<Product[]>('/api/products/featured'); }
  getProductBySlug(slug: string): Observable<Product> { return this.http.get<Product>(`/api/products/slug/${encodeURIComponent(slug)}`); }
  getProductById(id: number): Observable<Product> { return this.http.get<Product>(`/api/products/${id}`); }
  createProduct(payload: any) { return this.http.post<Product>('/api/products', payload); }
  updateProduct(id: number, payload: any) { return this.http.put<Product>(`/api/products/${id}`, payload); }
  deleteProduct(id: number) { return this.http.delete<any>(`/api/products/${id}`); }

  // Orders / checkout
  checkout(payload: any) { return this.http.post<PaymentStartResponse>('/api/orders/checkout', payload); }
  myOrders(): Observable<Order[]> { return this.http.get<Order[]>('/api/orders/my'); }
  getOrder(id: number): Observable<Order> { return this.http.get<Order>(`/api/orders/${id}`); }
  adminOrders(params: Record<string, any>): Observable<PagedResult<Order>> {
    let hp = new HttpParams();
    Object.entries(params).forEach(([k, v]) => { if (v !== undefined && v !== null && v !== '') hp = hp.set(k, String(v)); });
    return this.http.get<PagedResult<Order>>('/api/orders', { params: hp });
  }
  updateOrderStatus(id: number, payload: { status: string; trackingCode?: string; adminNote?: string }) {
    return this.http.patch<Order>(`/api/orders/${id}/status`, payload);
  }

  // Payments
  verifyPayment(authority: string) { return this.http.post<PaymentVerifyResponse>('/api/payments/verify', { authority }); }
  failPayment(authority: string) { return this.http.post<PaymentVerifyResponse>('/api/payments/fail', { authority }); }

  // Admin
  dashboard(): Observable<DashboardStats> { return this.http.get<DashboardStats>('/api/admin/dashboard'); }
  users(): Observable<any[]> { return this.http.get<any[]>('/api/admin/users'); }

  // Landing (dynamic templates + content)
  getLanding(): Observable<LandingPublic> { return this.http.get<LandingPublic>('/api/landing'); }
  adminGetLanding(): Observable<AdminLanding> { return this.http.get<AdminLanding>('/api/admin/landing'); }
  adminSaveLanding(payload: { activeTemplate: string; templateKey: string; content: LandingContent }): Observable<AdminLanding> {
    return this.http.put<AdminLanding>('/api/admin/landing', payload);
  }
}
