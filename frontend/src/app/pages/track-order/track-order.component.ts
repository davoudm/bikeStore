import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/auth.service';
import { ApiService } from '../../core/api.service';
import { Order } from '../../core/models';
import { JalaliDatePipe, TomanPipe, StatusFaPipe } from '../../shared/pipes';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, JalaliDatePipe, TomanPipe, StatusFaPipe],
  template: `
  <div class="container page-top">
    <div class="breadcrumb"><a routerLink="/">خانه</a><span>/</span><span>پیگیری سفارش</span></div>
    <h1 class="page-title">پیگیری سفارش</h1>
    <p class="page-sub">برای مشاهده وضعیت سفارش‌های خود، وارد حساب کاربری شوید.</p>
  </div>

  <section class="section" style="padding-top:20px;">
    <div class="container">
      <div class="card card-pad" *ngIf="!auth.isLoggedIn(); else loggedTpl" style="max-width:640px; margin-inline:auto; text-align:center;">
        <h3>برای پیگیری سفارش وارد شوید</h3>
        <p class="muted">پس از ورود، می‌توانید وضعیت سفارش‌ها و کد رهگیری مرسولات را ببینید.</p>
        <div class="btn-row">
          <a routerLink="/login" [queryParams]="{returnUrl:'/track-order'}" class="btn btn-primary">ورود</a>
          <a routerLink="/register" class="btn btn-outline">ثبت‌نام</a>
        </div>
      </div>

      <ng-template #loggedTpl>
        <div *ngIf="loading" class="card card-pad">در حال بارگذاری سفارش‌ها...</div>
        <div class="empty-state card" *ngIf="!loading && orders.length===0">
          <h3>سفارشی برای پیگیری ندارید</h3>
          <a routerLink="/products" class="btn btn-primary">مشاهده محصولات</a>
        </div>
        <div class="card table-wrap" *ngIf="orders.length">
          <table>
            <thead><tr><th>شماره سفارش</th><th>تاریخ</th><th>مبلغ</th><th>وضعیت</th><th>کد رهگیری</th><th></th></tr></thead>
            <tbody>
              <tr *ngFor="let o of orders">
                <td style="direction:ltr; text-align:right">{{o.orderNumber}}</td>
                <td>{{o.createdAt | jalaliDate:true}}</td>
                <td class="price">{{o.total | toman}}</td>
                <td><span class="status-pill" [class]="'status-'+o.status">{{o.status | statusFa}}</span></td>
                <td>{{o.trackingCode || '-'}}</td>
                <td><a [routerLink]="['/orders', o.id]" class="btn btn-outline btn-sm">جزئیات</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      </ng-template>
    </div>
  </section>
  `,
  styles: [`
    .btn-row { display:flex; gap:12px; justify-content:center; flex-wrap:wrap; margin-top:16px; }
  `]
})
export class TrackOrderComponent {
  orders: Order[] = [];
  loading = true;
  constructor(public auth: AuthService, private api: ApiService) {
    if (this.auth.isLoggedIn()) {
      this.api.myOrders().subscribe({ next: o => { this.orders = o; this.loading = false; }, error: () => this.loading = false });
    } else { this.loading = false; }
  }
}
