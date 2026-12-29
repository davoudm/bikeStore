import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { Category, Product } from '../../core/models';
import { ProductCardComponent } from '../../shared/product-card.component';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, ProductCardComponent],
  template: `
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <span class="eyebrow">حرکت هوشمندانه، انتخاب حرفه‌ای</span>
        <h1>دوچرخه و اسکوتر مناسب سبک زندگی شما</h1>
        <p>از مسیرهای شهری تا ماجراجویی‌های خارج از شهر، بهترین مدل‌ها را با ضمانت اصالت، پرداخت امن و ارسال سریع از بایک‌استور تهیه کنید.</p>
        <div class="hero-actions">
          <a routerLink="/products" class="btn btn-primary">مشاهده محصولات</a>
          <a routerLink="/products" [queryParams]="{type:'Scooter'}" class="btn btn-outline">اسکوترهای برقی</a>
        </div>
        <div class="hero-stats">
          <div><strong>+۵۰</strong><span>مدل محصول</span></div>
          <div><strong>۲۴ ساعته</strong><span>پردازش سفارش</span></div>
          <div><strong>اصالت</strong><span>ضمانت کالا</span></div>
        </div>
      </div>
      <div class="hero-visual">
        <div class="hero-card">
          <img src="/assets/images/hero-bike.svg" alt="دوچرخه">
          <div class="hero-float f1"><strong>ارسال سریع</strong><span>به سراسر ایران</span></div>
          <div class="hero-float f2"><strong>پرداخت امن</strong><span>درگاه آنلاین</span></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">دسته‌بندی‌ها</span>
          <h2>چه نوع وسیله نقلیه‌ای می‌خواهید؟</h2>
          <p>دسته‌بندی موردنظر را انتخاب کنید و سریع به محصولات برسید.</p>
        </div>
      </div>
      <div class="grid grid-4 cat-grid">
        <a class="cat-card" *ngFor="let c of categories" [routerLink]="['/products']" [queryParams]="{categoryId: c.id}">
          <div class="cat-media"><img [src]="c.imageUrl || fallback" [alt]="c.name"></div>
          <div class="cat-body">
            <h3>{{c.name}}</h3>
            <p>{{c.description || 'مشاهده محصولات این دسته'}}</p>
            <span class="cat-link">{{c.productCount}} محصول</span>
          </div>
        </a>
      </div>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">منتخب فروشگاه</span>
          <h2>محصولات پرفروش و محبوب</h2>
          <p>مدل‌های محبوب مشتریان، آماده سفارش.</p>
        </div>
        <a routerLink="/products" class="btn btn-outline">مشاهده همه</a>
      </div>
      <div class="grid grid-4" *ngIf="!loading; else loadingTpl">
        <app-product-card *ngFor="let p of featured" [product]="p"></app-product-card>
      </div>
      <ng-template #loadingTpl>
        <div class="grid grid-4">
          <div class="card" *ngFor="let i of [1,2,3,4]" style="padding:16px">
            <div class="skeleton" style="height:220px; margin-bottom:14px"></div>
            <div class="skeleton" style="height:18px; width:70%; margin-bottom:10px"></div>
            <div class="skeleton" style="height:14px; width:100%"></div>
          </div>
        </div>
      </ng-template>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="benefits card">
        <div class="benefit"><div class="b-icon">🛡️</div><div><h3>ضمانت اصالت کالا</h3><p>تمام محصولات با ضمانت اصالت و کیفیت عرضه می‌شوند.</p></div></div>
        <div class="benefit"><div class="b-icon">🚚</div><div><h3>ارسال سریع</h3><p>بسته‌بندی مطمئن و ارسال به سراسر کشور.</p></div></div>
        <div class="benefit"><div class="b-icon">💳</div><div><h3>پرداخت امن</h3><p>پرداخت آنلاین و ثبت سفارش ساده و سریع.</p></div></div>
        <div class="benefit"><div class="b-icon">🎧</div><div><h3>پشتیبانی پاسخ‌گو</h3><p>همراهی در انتخاب محصول و پیگیری سفارش.</p></div></div>
      </div>
    </div>
  </section>

  <section class="section promo-wrap">
    <div class="container promo">
      <div>
        <span class="eyebrow">پیشنهاد ویژه</span>
        <h2>اسکوتر برقی، گزینه هوشمند رفت‌وآمد شهری</h2>
        <p>با اسکوترهای برقی، رفت‌وآمد روزانه را سریع‌تر، اقتصادی‌تر و لذت‌بخش‌تر کنید.</p>
        <a routerLink="/products" [queryParams]="{type:'Scooter', sort:'newest'}" class="btn btn-primary">مشاهده اسکوترها</a>
      </div>
      <div class="promo-media"><img src="/assets/images/products/pro-scooter.svg" alt="اسکوتر برقی"></div>
    </div>
  </section>
  `,
  styles: [`
    .hero { padding: 34px 0 24px; background: linear-gradient(180deg, #eef7f5 0%, #f6f8fb 100%); overflow:hidden; }
    .hero-grid { display:grid; grid-template-columns: 1.05fr .95fr; gap:32px; align-items:center; min-height: calc(100vh - 120px); }
    .hero-copy h1 { margin:0; font-size: clamp(34px, 5vw, 58px); line-height:1.25; letter-spacing:-.5px; max-width: 760px; }
    .hero-copy p { margin:22px 0 0; color:#5d7079; font-size:18px; max-width: 640px; line-height:1.9; }
    .hero-actions { display:flex; gap:14px; margin-top:30px; flex-wrap:wrap; }
    .hero-stats { display:flex; gap:28px; margin-top:34px; flex-wrap:wrap; }
    .hero-stats div { padding-right:18px; border-right:1px solid #d8e6e2; }
    .hero-stats div:first-child { padding-right:0; border-right:0; }
    .hero-stats strong { display:block; font-size:20px; color:var(--text); }
    .hero-stats span { color:var(--muted); font-size:14px; }
    .hero-card { position:relative; border-radius:30px; overflow:visible; }
    .hero-card > img { width:100%; height:min(620px, 70vh); object-fit:cover; border-radius:30px; box-shadow: var(--shadow-lg); }
    .hero-float { position:absolute; background:#fff; border:1px solid var(--line); border-radius:16px; padding:14px 18px; box-shadow:var(--shadow); }
    .hero-float strong { display:block; font-size:15px; } .hero-float span { color:var(--muted); font-size:13px; }
    .f1 { top:28px; left:-18px; } .f2 { bottom:28px; right:-18px; }
    .cat-card { background:#fff; border:1px solid var(--line); border-radius:20px; overflow:hidden; box-shadow:var(--shadow); transition:all .2s; }
    .cat-card:hover { transform:translateY(-4px); box-shadow:var(--shadow-lg); }
    .cat-media { aspect-ratio: 4/3; overflow:hidden; background:#f3f6f7; }
    .cat-media img { width:100%; height:100%; object-fit:cover; transition:transform .4s; }
    .cat-card:hover .cat-media img { transform:scale(1.03); }
    .cat-body { padding:20px; } .cat-body h3 { margin:0 0 6px; font-size:20px; }
    .cat-body p { margin:0; color:var(--muted); font-size:14px; min-height:44px; }
    .cat-link { display:inline-block; margin-top:14px; color:var(--primary); font-weight:700; font-size:14px; }
    .section-soft { background:#f2f7f8; }
    .benefits { padding:28px; display:grid; grid-template-columns: repeat(4, 1fr); gap:24px; }
    .benefit { display:flex; gap:14px; align-items:flex-start; }
    .b-icon { width:52px; height:52px; border-radius:14px; background:var(--primary-soft); display:flex; align-items:center; justify-content:center; font-size:24px; flex-shrink:0; }
    .benefit h3 { margin:0 0 6px; font-size:17px; } .benefit p { margin:0; color:var(--muted); font-size:14px; line-height:1.8; }
    .promo-wrap { padding-top:10px; }
    .promo { background:linear-gradient(135deg, #0f766e, #134e4a); color:#fff; border-radius:30px; padding:36px; display:grid; grid-template-columns: 1fr 1fr; gap:28px; align-items:center; overflow:hidden; }
    .promo .eyebrow { color:#bfe7de; } .promo h2 { margin:0; font-size:clamp(28px,4vw,42px); line-height:1.35; }
    .promo p { color:#d8eeea; margin:16px 0 24px; font-size:17px; max-width:560px; }
    .promo .btn-primary { background:#fff; color:#0f766e; box-shadow:none; } .promo .btn-primary:hover { background:#f0fbf9; }
    .promo-media img { width:100%; height:360px; object-fit:cover; border-radius:22px; }
    @media (max-width: 1100px) { .hero-grid { grid-template-columns: 1fr; min-height:auto; padding:20px 0 10px; } .hero-card > img { height:480px; } .f1{left:10px;} .f2{right:10px;} .benefits { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 900px) { .promo { grid-template-columns: 1fr; } .promo-media img { height:300px; } }
    @media (max-width: 640px) { .hero-copy p { font-size:16px; } .hero-stats { gap:16px; } .hero-stats div { border-right:0; padding-right:0; min-width:90px; } .hero-card > img { height:360px; } .hero-float{display:none;} .benefits { grid-template-columns: 1fr; padding:20px; } .promo { padding:24px; border-radius:24px; } }
  `]
})
export class HomeComponent implements OnInit {
  categories: Category[] = [];
  featured: Product[] = [];
  loading = true;
  fallback = '/assets/images/fallback.svg';
  constructor(private api: ApiService) {}
  ngOnInit(): void {
    this.api.getCategories().subscribe({ next: c => this.categories = c.slice(0, 4), error: () => {} });
    this.api.getFeaturedProducts().subscribe({ next: p => { this.featured = p; this.loading = false; }, error: () => { this.loading = false; } });
  }
}
