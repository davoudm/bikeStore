import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/cart.service';
import { TomanPipe } from '../../shared/pipes';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, TomanPipe],
  template: `
  <div class="container page-top">
    <div class="breadcrumb"><a routerLink="/">خانه</a><span>/</span><span>سبد خرید</span></div>
    <h1 class="page-title">سبد خرید شما</h1>
  </div>

  <section class="section" style="padding-top:20px;">
    <div class="container" *ngIf="cart.items().length > 0; else emptyTpl">
      <div class="cart-layout">
        <div class="card cart-list">
          <div class="cart-item" *ngFor="let item of cart.items()">
            <a class="item-img" [routerLink]="['/products', item.product.slug]">
              <img [src]="item.product.imageUrl || fallback" [alt]="item.product.name">
            </a>
            <div class="item-info">
              <a class="item-title" [routerLink]="['/products', item.product.slug]">{{item.product.name}}</a>
              <span class="muted" style="font-size:14px">برند: {{item.product.brand}} | موجودی: {{item.product.stock}}</span>
              <div class="price-row">
                <span class="price">{{cart.unitPrice(item.product) | toman}}</span>
                <span class="price-old" *ngIf="item.product.discountPrice">{{item.product.price | toman}}</span>
              </div>
            </div>
            <div class="item-actions">
              <div class="qty">
                <button (click)="cart.setQuantity(item.product.id, item.quantity - 1)">-</button>
                <span>{{item.quantity}}</span>
                <button (click)="cart.setQuantity(item.product.id, item.quantity + 1)" [disabled]="item.quantity >= item.product.stock">+</button>
              </div>
              <div class="line-total">{{(cart.unitPrice(item.product) * item.quantity) | toman}}</div>
              <button class="remove-btn" (click)="cart.remove(item.product.id)">حذف</button>
            </div>
          </div>
        </div>

        <aside class="card card-pad summary">
          <h3>خلاصه سفارش</h3>
          <div class="sum-row"><span>تعداد کالا</span><strong>{{cart.count()}}</strong></div>
          <div class="sum-row"><span>جمع کل کالاها</span><strong>{{cart.subtotal() | toman}}</strong></div>
          <div class="sum-row"><span>هزینه ارسال</span><strong>{{cart.shipping() === 0 ? 'رایگان' : (cart.shipping() | toman)}}</strong></div>
          <p class="input-hint" *ngIf="cart.shipping() > 0">با خرید بالای {{30000000 | toman}} ارسال رایگان می‌شود.</p>
          <div class="divider"></div>
          <div class="sum-row total"><span>مبلغ قابل پرداخت</span><strong>{{cart.total() | toman}}</strong></div>
          <a routerLink="/checkout" class="btn btn-primary btn-block" style="margin-top:18px">ادامه و ثبت سفارش</a>
          <a routerLink="/products" class="btn btn-outline btn-block" style="margin-top:10px">ادامه خرید</a>
        </aside>
      </div>
    </div>

    <ng-template #emptyTpl>
      <div class="container">
        <div class="empty-state card">
          <div class="icon">🛒</div>
          <h3>سبد خرید شما خالی است</h3>
          <p>برای انتخاب محصول به فروشگاه مراجعه کنید.</p>
          <a routerLink="/products" class="btn btn-primary">مشاهده محصولات</a>
        </div>
      </div>
    </ng-template>
  </section>
  `,
  styles: [`
    .cart-layout { display:grid; grid-template-columns: 1fr 380px; gap:24px; align-items:start; }
    .cart-item { display:grid; grid-template-columns: 110px 1fr auto; gap:20px; padding:20px; border-bottom:1px solid var(--line); align-items:center; }
    .cart-item:last-child { border-bottom:0; }
    .item-img { width:110px; height:110px; border-radius:14px; overflow:hidden; background:#f4f7f8; }
    .item-img img { width:100%; height:100%; object-fit:cover; }
    .item-info { display:flex; flex-direction:column; gap:8px; }
    .item-title { font-weight:700; font-size:17px; }
    .item-title:hover { color:var(--primary); }
    .item-actions { display:flex; flex-direction:column; align-items:flex-end; gap:10px; }
    .qty { display:inline-flex; align-items:center; border:1px solid var(--line); border-radius:10px; overflow:hidden; }
    .qty button { width:34px; height:36px; border:0; background:#fff; }
    .qty button:disabled { color:#cbd5e1; }
    .qty span { min-width:36px; text-align:center; font-weight:700; font-size:14px; }
    .line-total { font-weight:700; font-size:14px; }
    .remove-btn { background:none; border:0; color:var(--danger); font-size:13px; }
    .summary h3 { margin:0 0 18px; }
    .sum-row { display:flex; justify-content:space-between; gap:12px; margin:12px 0; font-size:14px; }
    .sum-row.total { font-size:17px; margin:0; }
    .sum-row.total strong { color:var(--primary); }
    @media (max-width: 960px) { .cart-layout { grid-template-columns: 1fr; } }
    @media (max-width: 640px) {
      .cart-item { grid-template-columns: 80px 1fr; }
      .item-img { width:80px; height:80px; }
      .item-actions { grid-column: 1 / -1; flex-direction:row; align-items:center; justify-content:space-between; flex-wrap:wrap; }
    }
  `]
})
export class CartComponent {
  fallback = '/assets/images/fallback.svg';
  constructor(public cart: CartService) {}
}
