import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { AuthService } from '../../core/auth.service';
import { Order } from '../../core/models';
import { JalaliDatePipe, TomanPipe, StatusFaPipe } from '../../shared/pipes';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, JalaliDatePipe, TomanPipe, StatusFaPipe],
  template: `
  <div class="container page-top">
    <div class="breadcrumb"><a routerLink="/">خانه</a><span>/</span><span>حساب کاربری</span></div>
    <h1 class="page-title">پروفایل و سفارش‌های من</h1>
  </div>

  <section class="section" style="padding-top:20px;">
    <div class="container profile-layout">
      <aside class="card card-pad side">
        <div class="avatar">{{(auth.currentUser()?.fullName || 'U')[0]}}</div>
        <h3>{{auth.currentUser()?.fullName}}</h3>
        <p class="muted">{{auth.currentUser()?.email}}</p>
        <div class="divider"></div>
        <div class="info-line" *ngIf="auth.currentUser()?.phone"><span>تلفن</span><strong>{{auth.currentUser()?.phone}}</strong></div>
        <div class="info-line" *ngIf="auth.currentUser()?.address"><span>آدرس</span><strong>{{auth.currentUser()?.address}}</strong></div>
        <button class="btn btn-outline btn-block" style="margin-top:18px" (click)="auth.logout()">خروج</button>
      </aside>

      <div>
        <div class="section-head" style="margin-bottom:16px">
          <h2 style="font-size:24px; margin:0">سفارش‌های من ({{orders.length}})</h2>
        </div>

        <div *ngIf="loading" class="card card-pad">در حال بارگذاری...</div>
        <div class="empty-state card" *ngIf="!loading && orders.length===0">
          <div class="icon">📦</div>
          <h3>هنوز سفارشی ثبت نکرده‌اید</h3>
          <a routerLink="/products" class="btn btn-primary">شروع خرید</a>
        </div>

        <div class="order-list" *ngIf="orders.length">
          <div class="order-card card" *ngFor="let o of orders">
            <div class="order-head">
              <div>
                <span class="muted" style="font-size:13px">شماره سفارش</span>
                <strong class="order-no">{{o.orderNumber}}</strong>
              </div>
              <span class="status-pill" [class]="'status-'+o.status">{{o.status | statusFa}}</span>
            </div>
            <div class="order-body">
              <div class="meta-item"><span>تاریخ ثبت</span><strong>{{o.createdAt | jalaliDate:true}}</strong></div>
              <div class="meta-item"><span>تعداد اقلام</span><strong>{{o.items.length}} قلم</strong></div>
              <div class="meta-item"><span>مبلغ کل</span><strong class="price">{{o.total | toman}}</strong></div>
              <a [routerLink]="['/orders', o.id]" class="btn btn-outline btn-sm">جزئیات و پیگیری</a>
            </div>
            <div class="tracking" *ngIf="o.trackingCode">
              <span>کد رهگیری: </span><strong>{{o.trackingCode}}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  `,
  styles: [`
    .profile-layout { display:grid; grid-template-columns: 280px 1fr; gap:24px; align-items:start; }
    .side { text-align:center; }
    .avatar { width:72px; height:72px; border-radius:20px; background:var(--primary-soft); color:var(--primary); font-size:28px; font-weight:800; display:flex; align-items:center; justify-content:center; margin:0 auto 14px; }
    .side h3 { margin:0; } .side p { margin:6px 0 0; font-size:13px; direction:ltr; }
    .info-line { text-align:right; margin:12px 0; font-size:13px; }
    .info-line span { display:block; color:var(--muted); }
    .info-line strong { font-weight:600; word-break:break-word; }
    .order-list { display:flex; flex-direction:column; gap:16px; }
    .order-card { overflow:hidden; }
    .order-head { display:flex; justify-content:space-between; align-items:center; padding:16px 20px; background:#fafcfc; border-bottom:1px solid var(--line); gap:12px; flex-wrap:wrap; }
    .order-no { display:block; direction:ltr; text-align:right; font-size:15px; margin-top:2px; }
    .order-body { padding:18px 20px; display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap; }
    .meta-item span { display:block; color:var(--muted); font-size:12px; }
    .meta-item strong { font-size:14px; }
    .tracking { padding:10px 20px; background:var(--primary-soft); font-size:14px; color:var(--primary-2); }
    @media (max-width: 900px) { .profile-layout { grid-template-columns: 1fr; } }
  `]
})
export class ProfileComponent implements OnInit {
  orders: Order[] = [];
  loading = true;
  constructor(private api: ApiService, public auth: AuthService) {}
  ngOnInit(): void {
    this.api.myOrders().subscribe({
      next: o => { this.orders = o; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }
}
