import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { Order } from '../../core/models';
import { JalaliDatePipe, TomanPipe, StatusFaPipe } from '../../shared/pipes';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, JalaliDatePipe, TomanPipe, StatusFaPipe],
  template: `
  <div class="container page-top" *ngIf="order">
    <div class="breadcrumb">
      <a routerLink="/">خانه</a><span>/</span>
      <a routerLink="/profile">سفارش‌های من</a><span>/</span>
      <span>{{order.orderNumber}}</span>
    </div>
    <h1 class="page-title">جزئیات سفارش</h1>
  </div>

  <section class="section" style="padding-top:20px;" *ngIf="order">
    <div class="container detail-grid">
      <div>
        <div class="card card-pad progress-card">
          <div class="status-line">
            <span class="status-pill" [class]="'status-'+order.status">{{order.status | statusFa}}</span>
            <span class="muted">ثبت در {{order.createdAt | jalaliDate:true}}</span>
          </div>

          <div class="timeline" *ngIf="order.status !== 'Cancelled' && order.status !== 'PendingPayment'">
            <div class="step done"><span class="dot">✓</span><strong>ثبت سفارش</strong></div>
            <div class="step" [class.done]="['Paid','Processing','Shipped','Delivered'].includes(order.status)"><span class="dot">{{['Paid','Processing','Shipped','Delivered'].includes(order.status) ? '✓' : '۲'}}</span><strong>پرداخت</strong></div>
            <div class="step" [class.done]="['Processing','Shipped','Delivered'].includes(order.status)"><span class="dot">{{['Processing','Shipped','Delivered'].includes(order.status) ? '✓' : '۳'}}</span><strong>پردازش</strong></div>
            <div class="step" [class.done]="['Shipped','Delivered'].includes(order.status)"><span class="dot">{{['Shipped','Delivered'].includes(order.status) ? '✓' : '۴'}}</span><strong>ارسال</strong></div>
            <div class="step" [class.done]="order.status === 'Delivered'"><span class="dot">{{order.status === 'Delivered' ? '✓' : '۵'}}</span><strong>تحویل</strong></div>
          </div>

          <div class="alert alert-info" *ngIf="order.trackingCode">کد رهگیری مرسوله: <strong>{{order.trackingCode}}</strong></div>
          <div class="alert alert-success" *ngIf="order.payment?.refId">شماره مرجع پرداخت: <strong>{{order.payment?.refId}}</strong></div>
          <div class="alert alert-info" *ngIf="order.adminNote">یادداشت پشتیبانی: {{order.adminNote}}</div>
        </div>

        <div class="card card-pad">
          <h3 style="margin-top:0">اقلام سفارش</h3>
          <div class="item" *ngFor="let i of order.items">
            <img [src]="i.imageUrl || fallback" [alt]="i.productName">
            <div class="item-info">
              <strong>{{i.productName}}</strong>
              <span class="muted">تعداد: {{i.quantity}}</span>
            </div>
            <div class="item-price">{{i.lineTotal | toman}}</div>
          </div>
        </div>
      </div>

      <aside class="card card-pad">
        <h3 style="margin-top:0">اطلاعات ارسال</h3>
        <p><strong>گیرنده:</strong> {{order.recipientName}}</p>
        <p><strong>تلفن:</strong> <span dir="ltr">{{order.phone}}</span></p>
        <p *ngIf="order.city"><strong>شهر:</strong> {{order.city}}</p>
        <p><strong>آدرس:</strong> {{order.address}}</p>
        <p *ngIf="order.postalCode"><strong>کد پستی:</strong> {{order.postalCode}}</p>
        <p *ngIf="order.notes" class="muted"><strong>یادداشت:</strong> {{order.notes}}</p>

        <div class="divider"></div>
        <div class="sum"><span>جمع کالاها</span><strong>{{order.subtotal | toman}}</strong></div>
        <div class="sum"><span>هزینه ارسال</span><strong>{{order.shippingCost === 0 ? 'رایگان' : (order.shippingCost | toman)}}</strong></div>
        <div class="sum total"><span>مبلغ کل</span><strong>{{order.total | toman}}</strong></div>

        <a routerLink="/track-order" class="btn btn-outline btn-block" style="margin-top:16px">پیگیری دیگر سفارش‌ها</a>
      </aside>
    </div>
  </section>
  `,
  styles: [`
    .detail-grid { display:grid; grid-template-columns: 1fr 360px; gap:24px; align-items:start; }
    .progress-card { margin-bottom:24px; }
    .status-line { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:24px; }
    .timeline { display:flex; justify-content:space-between; position:relative; margin:20px 0; gap:10px; flex-wrap:wrap; }
    .step { flex:1; min-width:90px; text-align:center; font-size:13px; color:var(--muted); }
    .step .dot { width:36px; height:36px; border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 8px; background:#eef2f4; color:#9aa8ae; font-weight:700; }
    .step.done { color:var(--primary); } .step.done .dot { background:var(--primary); color:#fff; }
    .item { display:grid; grid-template-columns:72px 1fr auto; gap:16px; align-items:center; padding:12px 0; border-bottom:1px solid var(--line); }
    .item:last-child { border-bottom:0; }
    .item img { width:72px; height:72px; object-fit:cover; border-radius:12px; }
    .item-info strong, .item-info span { display:block; }
    .item-info span { font-size:13px; }
    .item-price { font-weight:700; white-space:nowrap; }
    aside p { margin:8px 0; font-size:14px; }
    .sum { display:flex; justify-content:space-between; margin:10px 0; font-size:14px; }
    .sum.total { font-size:17px; } .sum.total strong { color:var(--primary); }
    @media (max-width: 960px) { .detail-grid { grid-template-columns: 1fr; } }
  `]
})
export class OrderDetailComponent implements OnInit {
  order?: Order;
  fallback = '/assets/images/fallback.svg';
  constructor(private route: ActivatedRoute, private api: ApiService) {}
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getOrder(id).subscribe({ next: o => this.order = o });
  }
}
