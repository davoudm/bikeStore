import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/cart.service';
import { AuthService } from '../../core/auth.service';
import { ApiService } from '../../core/api.service';
import { TomanPipe } from '../../shared/pipes';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TomanPipe],
  template: `
  <div class="container page-top">
    <div class="breadcrumb"><a routerLink="/">خانه</a><span>/</span><a routerLink="/cart">سبد خرید</a><span>/</span><span>تکمیل خرید</span></div>
    <h1 class="page-title">تکمیل اطلاعات سفارش</h1>
  </div>

  <section class="section" style="padding-top:20px;">
    <div class="container" *ngIf="cart.items().length > 0; else emptyTpl">
      <form class="checkout-layout" (ngSubmit)="submit()">
        <div class="card card-pad">
          <h2 class="form-title">اطلاعات ارسال</h2>
          <div class="form-grid">
            <div class="form-group">
              <label>نام و نام خانوادگی گیرنده *</label>
              <input name="recipientName" [(ngModel)]="form.recipientName" required placeholder="نام کامل">
            </div>
            <div class="form-group">
              <label>شماره تماس *</label>
              <input name="phone" [(ngModel)]="form.phone" required placeholder="۰۹۱۲xxxxxxx" dir="ltr">
            </div>
            <div class="form-group">
              <label>شهر</label>
              <input name="city" [(ngModel)]="form.city" placeholder="مثلاً تهران">
            </div>
            <div class="form-group">
              <label>کد پستی</label>
              <input name="postalCode" [(ngModel)]="form.postalCode" placeholder="۱۰ رقم">
            </div>
            <div class="form-group full">
              <label>نشانی کامل پستی *</label>
              <textarea name="address" [(ngModel)]="form.address" rows="3" required placeholder="خیابان، کوچه، پلاک..."></textarea>
            </div>
            <div class="form-group full">
              <label>توضیحات سفارش (اختیاری)</label>
              <textarea name="notes" [(ngModel)]="form.notes" rows="2" placeholder="ساعت مناسب تحویل یا نکات خاص..."></textarea>
            </div>
          </div>

          <div class="divider"></div>
          <h2 class="form-title">روش پرداخت</h2>
          <label class="pay-option" [class.selected]="form.paymentMethod==='Gateway'">
            <input type="radio" name="paymentMethod" value="Gateway" [(ngModel)]="form.paymentMethod">
            <div><strong>پرداخت اینترنتی (درگاه پرداخت)</strong><p>اتصال به درگاه پرداخت و پرداخت آنلاین</p></div>
          </label>
        </div>

        <aside class="card card-pad summary">
          <h3>سفارش شما</h3>
          <div class="mini-items">
            <div class="mini" *ngFor="let item of cart.items()">
              <span class="mini-name">{{item.product.name}} × {{item.quantity}}</span>
              <span class="mini-price">{{(cart.unitPrice(item.product) * item.quantity) | toman}}</span>
            </div>
          </div>
          <div class="divider"></div>
          <div class="sum-row"><span>هزینه ارسال</span><strong>{{cart.shipping() === 0 ? 'رایگان' : (cart.shipping() | toman)}}</strong></div>
          <div class="sum-row total"><span>جمع کل</span><strong>{{cart.total() | toman}}</strong></div>

          <div class="alert alert-danger" *ngIf="error">{{error}}</div>
          <button type="submit" class="btn btn-primary btn-block" [disabled]="loading">
            {{loading ? 'در حال اتصال به درگاه...' : 'ثبت سفارش و پرداخت'}}
          </button>
          <p class="input-hint">پس از کلیک به صفحه پرداخت هدایت می‌شوید.</p>
        </aside>
      </form>
    </div>

    <ng-template #emptyTpl>
      <div class="container">
        <div class="empty-state card">
          <h3>سبد خرید خالی است</h3>
          <a routerLink="/products" class="btn btn-primary">مشاهده محصولات</a>
        </div>
      </div>
    </ng-template>
  </section>
  `,
  styles: [`
    .checkout-layout { display:grid; grid-template-columns: 1fr 380px; gap:24px; align-items:start; }
    .form-title { margin:0 0 18px; font-size:22px; }
    .pay-option { display:flex; gap:14px; align-items:flex-start; border:2px solid var(--line); border-radius:16px; padding:16px; cursor:pointer; }
    .pay-option.selected { border-color:var(--primary); background:var(--primary-soft); }
    .pay-option input { width:auto; margin-top:6px; }
    .pay-option p { margin:4px 0 0; color:var(--muted); font-size:13px; }
    .mini-items { display:flex; flex-direction:column; gap:12px; }
    .mini { display:flex; justify-content:space-between; gap:12px; font-size:14px; }
    .mini-name { color:#42565f; }
    .mini-price { font-weight:600; white-space:nowrap; }
    .sum-row { display:flex; justify-content:space-between; margin:10px 0; font-size:14px; }
    .sum-row.total { font-size:17px; }
    .sum-row.total strong { color:var(--primary); }
    @media (max-width: 960px) { .checkout-layout { grid-template-columns: 1fr; } }
  `]
})
export class CheckoutComponent {
  loading = false;
  error = '';
  form = { recipientName: '', phone: '', city: '', postalCode: '', address: '', notes: '', paymentMethod: 'Gateway' };

  constructor(public cart: CartService, private auth: AuthService, private api: ApiService, private router: Router) {
    const u = this.auth.currentUser();
    if (u) {
      this.form.recipientName = u.fullName || '';
      this.form.phone = u.phone || '';
      this.form.address = u.address || '';
    }
  }

  submit() {
    this.error = '';
    if (!this.form.recipientName.trim() || !this.form.phone.trim() || !this.form.address.trim()) {
      this.error = 'لطفاً نام گیرنده، شماره تماس و آدرس را وارد کنید.';
      return;
    }
    this.loading = true;
    const payload = {
      ...this.form,
      callbackUrl: window.location.origin + '/payment-result',
      items: this.cart.items().map(i => ({ productId: i.product.id, quantity: i.quantity }))
    };

    this.api.checkout(payload).subscribe({
      next: res => {
        this.cart.clear();
        localStorage.setItem('last_payment_authority', res.authority);
        window.location.href = res.paymentUrl;
      },
      error: err => {
        this.loading = false;
        this.error = err?.error?.message || 'خطا در ثبت سفارش. لطفاً مجدداً تلاش کنید.';
      }
    });
  }
}
