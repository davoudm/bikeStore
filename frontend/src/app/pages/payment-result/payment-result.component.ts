import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { PaymentVerifyResponse } from '../../core/models';
import { TomanPipe } from '../../shared/pipes';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, TomanPipe],
  template: `
  <section class="section">
    <div class="container" style="max-width:640px">
      <div class="card card-pad result-card">
        <div *ngIf="loading" class="text-center">
          <div class="spinner"></div>
          <h2>در حال بررسی نتیجه پرداخت...</h2>
        </div>

        <div *ngIf="!loading && result">
          <div class="result-icon" [class.ok]="result.success">{{result.success ? '✓' : '✕'}}</div>
          <h1>{{result.success ? 'پرداخت با موفقیت انجام شد' : 'پرداخت ناموفق بود'}}</h1>
          <p class="muted">{{result.message}}</p>
          <div class="info card">
            <div><span>شماره سفارش</span><strong>{{result.orderNumber}}</strong></div>
            <div *ngIf="result.refId"><span>کد مرجع</span><strong>{{result.refId}}</strong></div>
          </div>
          <div class="actions">
            <a routerLink="/profile" class="btn btn-primary">مشاهده سفارش‌ها</a>
            <a routerLink="/products" class="btn btn-outline">بازگشت به فروشگاه</a>
          </div>
        </div>

        <div *ngIf="!loading && errorMsg" class="text-center">
          <h2>مشکلی پیش آمد</h2>
          <p class="muted">{{errorMsg}}</p>
          <a routerLink="/products" class="btn btn-primary">بازگشت به فروشگاه</a>
        </div>
      </div>
    </div>
  </section>
  `,
  styles: [`
    .result-card { text-align:center; padding:42px 32px; }
    .result-icon { width:80px; height:80px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:40px; margin:0 auto 18px; background:#fdecec; color:#dc2626; font-weight:700; }
    .result-icon.ok { background:#eaf8ee; color:#16a34a; }
    h1 { margin:0 0 10px; font-size:28px; }
    .info { text-align:right; padding:16px 20px; margin:24px 0; background:#f8fbfb; }
    .info div { display:flex; justify-content:space-between; margin:6px 0; }
    .actions { display:flex; gap:12px; justify-content:center; flex-wrap:wrap; }
    .spinner { width:52px; height:52px; border:4px solid #d8ece8; border-top-color:var(--primary); border-radius:50%; margin:0 auto 18px; animation:spin .8s linear infinite; }
    @keyframes spin { to { transform:rotate(360deg); } }
  `]
})
export class PaymentResultComponent implements OnInit {
  loading = true;
  result?: PaymentVerifyResponse;
  errorMsg = '';
  constructor(private route: ActivatedRoute, private api: ApiService) {}

  ngOnInit(): void {
    const qp = this.route.snapshot.queryParamMap;
    const authority = qp.get('authority') || localStorage.getItem('last_payment_authority') || '';
    const status = qp.get('status') || '';
    localStorage.removeItem('last_payment_authority');

    if (!authority) {
      this.loading = false; this.errorMsg = 'اطلاعات تراکنش یافت نشد.'; return;
    }

    if (status === 'OK') {
      this.api.verifyPayment(authority).subscribe({
        next: r => { this.result = r; this.loading = false; },
        error: err => { this.loading = false; this.errorMsg = err?.error?.message || 'خطا در تایید پرداخت.'; }
      });
    } else {
      this.api.failPayment(authority).subscribe({
        next: r => { this.result = r; this.loading = false; },
        error: () => { this.result = { success:false, message:'پرداخت انجام نشد.', orderNumber:'-', status:'Cancelled' }; this.loading = false; }
      });
    }
  }
}
