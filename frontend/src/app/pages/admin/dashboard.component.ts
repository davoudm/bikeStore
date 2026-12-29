import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { DashboardStats } from '../../core/models';
import { JalaliDatePipe, TomanPipe, StatusFaPipe } from '../../shared/pipes';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, JalaliDatePipe, TomanPipe, StatusFaPipe],
  template: `
  <div *ngIf="stats; else loadingTpl">
    <div class="page-header">
      <h1>داشبورد مدیریت</h1>
      <a routerLink="/admin/orders" class="btn btn-outline btn-sm">مدیریت سفارش‌ها</a>
    </div>

    <div class="stat-grid">
      <div class="card stat"><span>مجموع درآمد</span><strong class="price">{{stats.totalRevenue | toman}}</strong><small>پرداخت‌های موفق</small></div>
      <div class="card stat"><span>کل سفارش‌ها</span><strong>{{stats.totalOrders}}</strong><small>{{stats.pendingOrders}} در انتظار پرداخت</small></div>
      <div class="card stat"><span>در حال آماده‌سازی</span><strong>{{stats.processingOrders}}</strong><small>{{stats.shippedOrders}} ارسال‌شده</small></div>
      <div class="card stat"><span>تحویل‌شده</span><strong>{{stats.deliveredOrders}}</strong><small>سفارش‌های تکمیل‌شده</small></div>
      <div class="card stat"><span>محصولات</span><strong>{{stats.totalProducts}}</strong><small>{{stats.lowStockProducts}} کالای کم‌موجودی</small></div>
      <div class="card stat"><span>مشتریان</span><strong>{{stats.totalCustomers}}</strong><small>مشتریان ثبت‌نامی</small></div>
    </div>

    <div class="card table-wrap" style="margin-top:24px">
      <div class="table-head">
        <h3>آخرین سفارش‌ها</h3>
        <a routerLink="/admin/orders" class="link">مشاهده همه</a>
      </div>
      <table>
        <thead><tr><th>شماره سفارش</th><th>مشتری</th><th>مبلغ</th><th>وضعیت</th><th>تاریخ</th><th></th></tr></thead>
        <tbody>
          <tr *ngFor="let o of stats.recentOrders">
            <td style="direction:ltr; text-align:right">{{o.orderNumber}}</td>
            <td>{{o.customerName}}</td>
            <td class="price">{{o.total | toman}}</td>
            <td><span class="status-pill" [class]="'status-'+o.status">{{o.status | statusFa}}</span></td>
            <td>{{o.createdAt | jalaliDate:true}}</td>
            <td><a [routerLink]="['/admin/orders']" [queryParams]="{q: o.orderNumber}" class="btn btn-outline btn-sm">مشاهده</a></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <ng-template #loadingTpl><div class="card card-pad">در حال بارگذاری...</div></ng-template>
  `,
  styles: [`
    .page-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:12px; }
    .page-header h1 { margin:0; font-size:28px; }
    .stat-grid { display:grid; grid-template-columns: repeat(3, 1fr); gap:18px; }
    .stat { padding:20px; }
    .stat span { color:var(--muted); font-size:14px; display:block; }
    .stat strong { font-size:26px; display:block; margin:8px 0 4px; }
    .stat small { color:var(--muted); font-size:12px; }
    .table-head { padding:18px 20px; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--line); }
    .table-head h3 { margin:0; }
    .link { color:var(--primary); font-weight:600; font-size:14px; }
    @media (max-width: 1100px) { .stat-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 640px) { .stat-grid { grid-template-columns: 1fr; } }
  `]
})
export class AdminDashboardComponent implements OnInit {
  stats?: DashboardStats;
  constructor(private api: ApiService) {}
  ngOnInit(): void { this.api.dashboard().subscribe(s => this.stats = s); }
}
