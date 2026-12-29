import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { Order } from '../../core/models';
import { JalaliDatePipe, TomanPipe, StatusFaPipe } from '../../shared/pipes';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, JalaliDatePipe, TomanPipe, StatusFaPipe],
  template: `
  <h1 class="title">مدیریت سفارش‌ها و ارسال</h1>
  <div class="toolbar card">
    <input [(ngModel)]="q" placeholder="جستجو شماره سفارش، نام یا موبایل..." (keyup.enter)="search()">
    <select [(ngModel)]="status" (change)="search()">
      <option value="">همه وضعیت‌ها</option>
      <option value="PendingPayment">در انتظار پرداخت</option>
      <option value="Paid">پرداخت شده</option>
      <option value="Processing">در حال پردازش</option>
      <option value="Shipped">ارسال شده</option>
      <option value="Delivered">تحویل شده</option>
      <option value="Cancelled">لغو شده</option>
    </select>
    <button class="btn btn-primary" (click)="search()">اعمال</button>
  </div>

  <div class="order-card card" *ngFor="let o of orders">
    <div class="o-head">
      <div>
        <strong class="order-no">{{o.orderNumber}}</strong>
        <span class="muted" style="margin-right:10px">{{o.createdAt | jalaliDate:true}}</span>
      </div>
      <span class="status-pill" [class]="'status-'+o.status">{{o.status | statusFa}}</span>
    </div>
    <div class="o-body">
      <div class="col">
        <div class="label">مشتری و گیرنده</div>
        <strong>{{o.recipientName}}</strong>
        <div class="muted small">{{o.phone}} | {{o.customer?.email || ''}}</div>
        <div class="muted small">{{o.address}} {{o.city || ''}}</div>
      </div>
      <div class="col">
        <div class="label">اقلام</div>
        <div class="small item-line" *ngFor="let i of o.items">{{i.productName}} × {{i.quantity}}</div>
      </div>
      <div class="col">
        <div class="label">مبلغ</div>
        <strong class="price">{{o.total | toman}}</strong>
        <div class="muted small" *ngIf="o.payment">پرداخت: {{o.payment.status === 'Paid' ? 'موفق' : (o.payment.status | statusFa)}} {{o.payment.refId || ''}}</div>
        <div class="small tracking" *ngIf="o.trackingCode">کد رهگیری: <strong>{{o.trackingCode}}</strong></div>
      </div>
      <div class="col actions">
        <button class="btn btn-outline btn-sm" (click)="toggleExpand(o.id)">{{expandedId===o.id ? 'بستن' : 'تغییر وضعیت / ارسال'}}</button>
        <a [routerLink]="['/orders', o.id]" class="btn btn-light btn-sm" target="_blank">مشاهده</a>
      </div>
    </div>

    <div class="o-edit" *ngIf="expandedId===o.id">
      <div class="edit-grid">
        <div>
          <label>وضعیت جدید</label>
          <select [(ngModel)]="draft.status">
            <option value="PendingPayment">در انتظار پرداخت</option>
            <option value="Paid">پرداخت شده</option>
            <option value="Processing">در حال پردازش</option>
            <option value="Shipped">ارسال شده</option>
            <option value="Delivered">تحویل شده</option>
            <option value="Cancelled">لغو شده</option>
          </select>
        </div>
        <div>
          <label>کد رهگیری مرسوله</label>
          <input [(ngModel)]="draft.trackingCode" placeholder="مثلاً کد رهگیری پست">
        </div>
        <div style="grid-column:1 / -1">
          <label>یادداشت برای مشتری</label>
          <input [(ngModel)]="draft.adminNote" placeholder="مثلاً مرسوله تحویل پست شد">
        </div>
      </div>
      <div class="edit-actions">
        <button class="btn btn-primary btn-sm" (click)="saveStatus(o)" [disabled]="saving">ذخیره تغییرات</button>
        <button class="btn btn-light btn-sm" (click)="setQuick(o, 'Processing')">شروع پردازش</button>
        <button class="btn btn-light btn-sm" (click)="setQuick(o, 'Shipped')">ارسال شده</button>
        <button class="btn btn-light btn-sm" (click)="setQuick(o, 'Delivered')">تحویل داده شد</button>
      </div>
    </div>
  </div>

  <div class="pagination" *ngIf="totalPages > 1">
    <button class="btn btn-light btn-sm" [disabled]="page<=1" (click)="goPage(page-1)">قبلی</button>
    <span class="muted">صفحه {{page}} از {{totalPages}}</span>
    <button class="btn btn-light btn-sm" [disabled]="page>=totalPages" (click)="goPage(page+1)">بعدی</button>
  </div>
  `,
  styles: [`
    .title { margin:0 0 20px; }
    .toolbar { padding:16px; display:grid; grid-template-columns: 1fr 240px auto; gap:12px; margin-bottom:20px; }
    .order-card { margin-bottom:14px; overflow:hidden; }
    .o-head { padding:14px 20px; background:#fafcfc; border-bottom:1px solid var(--line); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; }
    .order-no { direction:ltr; display:inline-block; }
    .o-body { padding:18px 20px; display:grid; grid-template-columns: 1.2fr 1.2fr 1fr auto; gap:20px; align-items:start; }
    .label { font-size:12px; color:var(--muted); margin-bottom:6px; }
    .small { font-size:13px; }
    .item-line { margin:2px 0; }
    .tracking { margin-top:6px; color:var(--primary); }
    .actions { display:flex; flex-direction:column; gap:8px; }
    .actions .btn { width:100%; }
    .o-edit { padding:18px 20px; border-top:1px dashed var(--line); background:#fcfeff; }
    .edit-grid { display:grid; grid-template-columns: 1fr 1fr; gap:12px; }
    .edit-actions { display:flex; gap:8px; flex-wrap:wrap; margin-top:14px; }
    .edit-actions .btn { width:auto; }
    .pagination { display:flex; justify-content:center; gap:12px; align-items:center; margin-top:20px; }
    @media (max-width: 1200px) { .o-body { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 700px) { .toolbar { grid-template-columns: 1fr; } .o-body, .edit-grid { grid-template-columns: 1fr; } }
  `]
})
export class AdminOrdersComponent implements OnInit {
  orders: Order[] = [];
  q = '';
  status = '';
  page = 1;
  pageSize = 15;
  total = 0;
  get totalPages() { return Math.max(1, Math.ceil(this.total / this.pageSize)); }
  expandedId?: number;
  saving = false;
  draft = { status: '', trackingCode: '', adminNote: '' };

  constructor(private api: ApiService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(qp => {
      this.q = qp.get('q') || '';
      this.status = qp.get('status') || '';
      this.page = Number(qp.get('page') || 1);
      this.load();
    });
  }

  load() {
    this.api.adminOrders({ q: this.q, status: this.status, page: this.page, pageSize: this.pageSize }).subscribe(res => {
      this.orders = res.items;
      this.total = res.total;
    });
  }

  search() { this.page = 1; this.sync(); }
  goPage(p: number) { this.page = p; this.sync(); }
  sync() {
    const qp: any = {};
    if (this.q) qp.q = this.q;
    if (this.status) qp.status = this.status;
    if (this.page > 1) qp.page = this.page;
    this.router.navigate([], { relativeTo: this.route, queryParams: qp });
  }

  toggleExpand(id: number) {
    this.expandedId = this.expandedId === id ? undefined : id;
    const o = this.orders.find(x => x.id === id);
    if (o) this.draft = { status: o.status, trackingCode: o.trackingCode || '', adminNote: o.adminNote || '' };
  }

  saveStatus(o: Order) {
    this.saving = true;
    this.api.updateOrderStatus(o.id, this.draft).subscribe({
      next: updated => {
        const idx = this.orders.findIndex(x => x.id === o.id);
        if (idx >= 0) this.orders[idx] = updated;
        this.expandedId = undefined;
        this.saving = false;
      },
      error: err => { this.saving = false; alert(err?.error?.message || 'خطا در ذخیره وضعیت'); }
    });
  }

  setQuick(o: Order, status: string) {
    this.draft.status = status;
    this.saveStatus(o);
  }
}
