import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../core/models';
import { TomanPipe, ProductTypeFaPipe } from './pipes';
import { CartService } from '../core/cart.service';
import { ToastService } from '../core/toast.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink, TomanPipe, ProductTypeFaPipe],
  template: `
  <div class="p-card">
    <a class="p-media" [routerLink]="['/products', product.slug]">
      <img [src]="product.imageUrl || fallback" [alt]="product.name" loading="lazy">
      <div class="p-badges">
        <span class="badge badge-primary">{{product.type | productTypeFa}}</span>
        <span class="badge badge-warning" *ngIf="product.discountPrice">تخفیف</span>
        <span class="badge" *ngIf="product.stock <= 0">ناموجود</span>
      </div>
    </a>
    <div class="p-body">
      <div class="p-meta">
        <span>{{product.categoryName}}</span>
        <span class="dot"></span>
        <span>{{product.brand}}</span>
      </div>
      <a [routerLink]="['/products', product.slug]" class="p-title">{{product.name}}</a>
      <p class="p-desc">{{product.description}}</p>
      <div class="p-bottom">
        <div class="price-row">
          <span class="price">{{product.finalPrice | toman}}</span>
          <span class="price-old" *ngIf="product.discountPrice">{{product.price | toman}}</span>
        </div>
        <button class="btn btn-primary btn-sm" (click)="add()" [disabled]="product.stock <= 0">
          {{product.stock <= 0 ? 'ناموجود' : 'افزودن به سبد'}}
        </button>
      </div>
    </div>
  </div>
  `,
  styles: [`
    .p-card { background:#fff; border:1px solid var(--line); border-radius:20px; overflow:hidden; box-shadow:var(--shadow); transition:transform .2s, box-shadow .2s; height:100%; display:flex; flex-direction:column; }
    .p-card:hover { transform:translateY(-4px); box-shadow:var(--shadow-lg); }
    .p-media { position:relative; aspect-ratio: 4 / 3.3; background:#f3f6f7; overflow:hidden; display:block; }
    .p-media img { width:100%; height:100%; object-fit:cover; transition:transform .5s ease; }
    .p-card:hover .p-media img { transform:scale(1.03); }
    .p-badges { position:absolute; top:14px; right:14px; display:flex; gap:8px; flex-wrap:wrap; }
    .p-body { padding:20px; display:flex; flex-direction:column; gap:10px; flex:1; }
    .p-meta { display:flex; align-items:center; gap:8px; color:var(--muted); font-size:13px; }
    .dot { width:4px; height:4px; border-radius:50%; background:#b8c7cc; }
    .p-title { font-size:19px; font-weight:800; line-height:1.4; color:var(--text); }
    .p-title:hover { color:var(--primary); }
    .p-desc { margin:0; color:var(--muted); font-size:14px; line-height:1.8; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; min-height:50px; }
    .p-bottom { margin-top:auto; padding-top:10px; display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap; }
    @media (max-width:640px){ .p-bottom .btn{ width:auto; } }
  `]
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  fallback = '/assets/images/fallback.svg';
  constructor(private cart: CartService, private toast: ToastService) {}
  add() { this.cart.add(this.product, 1); this.toast.success('به سبد خرید اضافه شد.'); }
}
