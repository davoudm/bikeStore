import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { CartService } from '../../core/cart.service';
import { ToastService } from '../../core/toast.service';
import { Product } from '../../core/models';
import { TomanPipe, ProductTypeFaPipe } from '../../shared/pipes';
import { ProductCardComponent } from '../../shared/product-card.component';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, TomanPipe, ProductTypeFaPipe, ProductCardComponent],
  template: `
  <div class="container page-top" *ngIf="product">
    <div class="breadcrumb">
      <a routerLink="/">خانه</a><span>/</span>
      <a routerLink="/products">محصولات</a><span>/</span>
      <a [routerLink]="['/products']" [queryParams]="{categoryId: product.categoryId}">{{product.categoryName}}</a><span>/</span>
      <span>{{product.name}}</span>
    </div>
  </div>

  <section class="section" style="padding-top:16px;" *ngIf="product; else loadingTpl">
    <div class="container detail-layout">
      <div class="gallery card">
        <div class="main-img">
          <img [src]="selectedImage || product.imageUrl || fallback" [alt]="product.name">
        </div>
        <div class="thumbs" *ngIf="images.length > 1">
          <button *ngFor="let img of images" class="thumb" [class.active]="selectedImage===img" (click)="selectedImage=img">
            <img [src]="img" [alt]="product.name">
          </button>
        </div>
      </div>

      <div class="info">
        <div class="meta-row">
          <span class="badge badge-primary">{{product.type | productTypeFa}}</span>
          <span class="badge" *ngIf="product.brand">{{product.brand}}</span>
          <span class="badge badge-success" *ngIf="product.stock > 0">موجود</span>
          <span class="badge badge-danger" *ngIf="product.stock <= 0">ناموجود</span>
        </div>
        <h1 class="title">{{product.name}}</h1>
        <p class="desc">{{product.description}}</p>

        <div class="price-box card card-pad">
          <div class="price-row">
            <span class="price" style="font-size:28px">{{product.finalPrice | toman}}</span>
            <span class="price-old" *ngIf="product.discountPrice">{{product.price | toman}}</span>
          </div>
          <p class="muted" style="margin:8px 0 0; font-size:14px" *ngIf="product.discountPrice">صرفه‌جویی {{(product.price - product.finalPrice) | toman}}</p>
        </div>

        <div class="specs card">
          <div class="spec"><span>دسته‌بندی</span><strong>{{product.categoryName}}</strong></div>
          <div class="spec"><span>برند</span><strong>{{product.brand}}</strong></div>
          <div class="spec" *ngIf="product.color"><span>رنگ</span><strong>{{product.color}}</strong></div>
          <div class="spec" *ngIf="product.size"><span>سایز / اندازه</span><strong>{{product.size}}</strong></div>
          <div class="spec" *ngIf="product.motorType && product.motorType !== 'None'"><span>نوع موتور</span><strong>{{motorLabel(product.motorType)}}</strong></div>
          <div class="spec" *ngIf="product.rangeKm"><span>برد حرکتی</span><strong>{{product.rangeKm}} کیلومتر</strong></div>
          <div class="spec"><span>موجودی انبار</span><strong>{{product.stock > 0 ? (product.stock + ' عدد') : 'ناموجود'}}</strong></div>
        </div>

        <div class="buy-row">
          <div class="qty">
            <button (click)="decQty()" [disabled]="qty<=1">-</button>
            <span>{{qty}}</span>
            <button (click)="incQty()" [disabled]="qty>=product.stock">+</button>
          </div>
          <button class="btn btn-primary" style="flex:1" (click)="addToCart()" [disabled]="product.stock <= 0">
            {{product.stock <= 0 ? 'ناموجود' : 'افزودن به سبد خرید'}}
          </button>
        </div>

        <div class="assurance">
          <span>✓ ضمانت اصالت کالا</span>
          <span>✓ ارسال سریع</span>
          <span>✓ پشتیبانی</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-soft" *ngIf="related.length">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">محصولات مشابه</span>
          <h2>ممکن است این‌ها را هم دوست داشته باشید</h2>
        </div>
      </div>
      <div class="grid grid-4">
        <app-product-card *ngFor="let p of related" [product]="p"></app-product-card>
      </div>
    </div>
  </section>

  <ng-template #loadingTpl>
    <div class="container section">
      <div class="card card-pad">در حال بارگذاری محصول...</div>
    </div>
  </ng-template>
  `,
  styles: [`
    .detail-layout { display:grid; grid-template-columns: 1.05fr .95fr; gap:32px; align-items:start; }
    .gallery { overflow:hidden; padding:14px; }
    .main-img { aspect-ratio: 4/3.8; border-radius:16px; overflow:hidden; background:#f4f7f8; }
    .main-img img { width:100%; height:100%; object-fit:cover; }
    .thumbs { display:flex; gap:10px; margin-top:12px; flex-wrap:wrap; }
    .thumb { width:84px; height:84px; border-radius:12px; border:2px solid transparent; padding:0; overflow:hidden; background:#f4f7f8; }
    .thumb.active { border-color: var(--primary); }
    .thumb img { width:100%; height:100%; object-fit:cover; }
    .meta-row { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px; }
    .title { margin:0; font-size: clamp(28px, 4vw, 40px); line-height:1.3; }
    .desc { color:#5f717a; line-height:2; margin:16px 0 22px; font-size:16px; }
    .price-box { margin-bottom:18px; }
    .specs { overflow:hidden; margin-bottom:20px; }
    .spec { display:flex; justify-content:space-between; gap:16px; padding:14px 18px; border-bottom:1px solid var(--line); font-size:14px; }
    .spec:last-child { border-bottom:0; }
    .spec span { color:var(--muted); }
    .buy-row { display:flex; gap:14px; align-items:stretch; flex-wrap:wrap; }
    .qty { display:inline-flex; align-items:center; border:1px solid var(--line); border-radius:12px; overflow:hidden; background:#fff; }
    .qty button { width:44px; height:48px; border:0; background:#fff; font-size:20px; color:var(--text); }
    .qty button:hover:not(:disabled) { background:#f6f9fa; }
    .qty span { width:52px; text-align:center; font-weight:700; }
    .assurance { display:flex; gap:18px; flex-wrap:wrap; margin-top:20px; color:#60727b; font-size:14px; }
    .section-soft { background:#f2f7f8; }
    @media (max-width: 1000px) { .detail-layout { grid-template-columns: 1fr; } }
  `]
})
export class ProductDetailComponent implements OnInit {
  product?: Product;
  related: Product[] = [];
  selectedImage = '';
  images: string[] = [];
  qty = 1;
  fallback = '/assets/images/fallback.svg';

  constructor(private route: ActivatedRoute, private api: ApiService, private cart: CartService, private toast: ToastService) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(pm => {
      const slug = pm.get('slug');
      if (slug) this.load(slug);
    });
  }

  load(slug: string) {
    this.api.getProductBySlug(slug).subscribe({
      next: p => {
        this.product = p;
        this.qty = 1;
        this.images = [p.imageUrl, ...(p.gallery || '').split(',').map(x => x.trim()).filter(Boolean)].filter(Boolean) as string[];
        if (this.images.length === 0 && p.imageUrl) this.images = [p.imageUrl];
        this.selectedImage = this.images[0] || p.imageUrl || '';
        this.api.getProducts({ categoryId: p.categoryId, pageSize: 4 }).subscribe(res => {
          this.related = res.items.filter(x => x.id !== p.id).slice(0, 4);
        });
      },
      error: () => { this.toast.error('محصول یافت نشد.'); }
    });
  }

  addToCart() {
    if (!this.product) return;
    this.cart.add(this.product, this.qty);
    this.toast.success('محصول به سبد خرید اضافه شد.');
  }
  incQty() { if (this.product && this.qty < this.product.stock) this.qty++; }
  decQty() { if (this.qty > 1) this.qty--; }
  motorLabel(v: string) { return v === 'Electric' ? 'برقی' : v === 'Gas' ? 'بنزینی' : 'بدون موتور'; }
}
