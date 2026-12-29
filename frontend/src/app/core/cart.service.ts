import { Injectable, signal, computed, effect } from '@angular/core';
import { CartItem, Product } from './models';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly key = 'bikestore_cart';
  items = signal<CartItem[]>(this.load());

  count = computed(() => this.items().reduce((s, i) => s + i.quantity, 0));
  subtotal = computed(() => this.items().reduce((s, i) => s + this.unitPrice(i.product) * i.quantity, 0));
  shipping = computed(() => this.subtotal() === 0 ? 0 : (this.subtotal() >= 30000000 ? 0 : 450000));
  total = computed(() => this.subtotal() + this.shipping());

  constructor() {
    effect(() => localStorage.setItem(this.key, JSON.stringify(this.items())));
  }

  add(product: Product, quantity = 1) {
    if (product.stock <= 0) return;
    const items = [...this.items()];
    const idx = items.findIndex(i => i.product.id === product.id);
    if (idx >= 0) {
      const newQty = Math.min(items[idx].quantity + quantity, product.stock);
      items[idx] = { ...items[idx], quantity: newQty, product };
    } else {
      items.push({ product, quantity: Math.min(quantity, product.stock) });
    }
    this.items.set(items);
  }

  setQuantity(productId: number, quantity: number) {
    if (quantity <= 0) { this.remove(productId); return; }
    this.items.set(this.items().map(i => i.product.id === productId ? { ...i, quantity: Math.min(quantity, i.product.stock || quantity) } : i));
  }

  remove(productId: number) {
    this.items.set(this.items().filter(i => i.product.id !== productId));
  }

  clear() { this.items.set([]); }

  unitPrice(p: Product): number {
    return p.discountPrice && p.discountPrice > 0 && p.discountPrice < p.price ? p.discountPrice : p.price;
  }

  private load(): CartItem[] {
    try {
      const raw = localStorage.getItem(this.key);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(x => x && x.product && typeof x.quantity === 'number');
    } catch { return []; }
  }
}
