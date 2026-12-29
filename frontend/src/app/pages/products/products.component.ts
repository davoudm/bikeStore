import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/api.service';
import { Category, Product } from '../../core/models';
import { ProductCardComponent } from '../../shared/product-card.component';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ProductCardComponent],
  template: `
  <div class="container page-top">
    <div class="breadcrumb"><a routerLink="/">خانه</a><span>/</span><span>محصولات</span></div>
    <h1 class="page-title">فروشگاه دوچرخه و اسکوتر</h1>
    <p class="page-sub">مدل مناسب خود را پیدا کنید؛ از دوچرخه‌های شهری و کوهستان تا اسکوترهای برقی.</p>
  </div>

  <section class="section" style="padding-top:20px;">
    <div class="container products-layout">
      <aside class="filters card card-pad">
        <div class="filters-head">
          <h3>فیلترها</h3>
          <button class="link-btn" (click)="resetFilters()">حذف فیلترها</button>
        </div>

        <div class="form-group">
          <label>جستجو</label>
          <input [(ngModel)]="filters.q" placeholder="نام محصول یا برند..." (keyup.enter)="applyFilters()">
        </div>

        <div class="form-group">
          <label>نوع محصول</label>
          <select [(ngModel)]="filters.type" (change)="applyFilters()">
            <option value="">همه</option>
            <option value="Bicycle">دوچرخه</option>
            <option value="Scooter">اسکوتر</option>
          </select>
        </div>

        <div class="form-group">
          <label>دسته‌بندی</label>
          <select [(ngModel)]="filters.categoryId" (change)="applyFilters()">
            <option value="">همه دسته‌ها</option>
            <option *ngFor="let c of categories" [value]="c.id">{{c.name}}</option>
          </select>
        </div>

        <div class="form-group">
          <label>مرتب‌سازی</label>
          <select [(ngModel)]="filters.sort" (change)="applyFilters()">
            <option value="">پیشنهادی</option>
            <option value="newest">جدیدترین</option>
            <option value="priceAsc">ارزان‌ترین</option>
            <option value="priceDesc">گران‌ترین</option>
            <option value="name">نام</option>
          </select>
        </div>

        <div class="form-group">
          <label>حداقل قیمت (تومان)</label>
          <input type="number" [(ngModel)]="filters.minPrice" placeholder="مثلاً 5000000">
        </div>
        <div class="form-group">
          <label>حداکثر قیمت (تومان)</label>
          <input type="number" [(ngModel)]="filters.maxPrice" placeholder="مثلاً 50000000">
        </div>

        <label class="check-row"><input type="checkbox" [(ngModel)]="filters.inStock" (change)="applyFilters()"> فقط کالاهای موجود</label>
        <label class="check-row"><input type="checkbox" [(ngModel)]="filters.featured" (change)="applyFilters()"> فقط محصولات ویژه</label>

        <button class="btn btn-primary btn-block" style="margin-top:14px" (click)="applyFilters()">اعمال فیلتر</button>
      </aside>

      <div class="results">
        <div class="results-bar card">
          <span>{{total}} محصول یافت شد</span>
          <div class="quick-types">
            <button class="chip" [class.active]="!filters.type" (click)="setType('')">همه</button>
            <button class="chip" [class.active]="filters.type==='Bicycle'" (click)="setType('Bicycle')">دوچرخه</button>
            <button class="chip" [class.active]="filters.type==='Scooter'" (click)="setType('Scooter')">اسکوتر</button>
          </div>
        </div>

        <div class="grid grid-3" *ngIf="!loading; else loadingTpl">
          <app-product-card *ngFor="let p of products" [product]="p"></app-product-card>
        </div>

        <ng-template #loadingTpl>
          <div class="grid grid-3">
            <div class="card" *ngFor="let i of [1,2,3,4,5,6]" style="padding:16px">
              <div class="skeleton" style="height:220px; margin-bottom:14px"></div>
              <div class="skeleton" style="height:18px; width:70%; margin-bottom:10px"></div>
              <div class="skeleton" style="height:14px; width:100%"></div>
            </div>
          </div>
        </ng-template>

        <div class="empty-state card" *ngIf="!loading && products.length === 0">
          <div class="icon">🔎</div>
          <h3>محصولی یافت نشد</h3>
          <p>فیلترها را تغییر دهید یا همه محصولات را مشاهده کنید.</p>
          <button class="btn btn-outline" (click)="resetFilters()">مشاهده همه محصولات</button>
        </div>

        <div class="pagination" *ngIf="totalPages > 1">
          <button class="btn btn-light btn-sm" [disabled]="page<=1" (click)="goPage(page-1)">قبلی</button>
          <span class="muted">صفحه {{page}} از {{totalPages}}</span>
          <button class="btn btn-light btn-sm" [disabled]="page>=totalPages" (click)="goPage(page+1)">بعدی</button>
        </div>
      </div>
    </div>
  </section>
  `,
  styles: [`
    .products-layout { display:grid; grid-template-columns: 300px 1fr; gap:24px; align-items:start; }
    .filters { position:sticky; top:96px; }
    .filters-head { display:flex; justify-content:space-between; align-items:center; margin-bottom:18px; }
    .filters-head h3 { margin:0; font-size:20px; }
    .link-btn { background:none; border:0; color:var(--primary); font-weight:600; padding:0; }
    .check-row { display:flex; align-items:center; gap:10px; margin:10px 0; color:#4f636c; font-size:14px; }
    .check-row input { width:18px; height:18px; }
    .results-bar { padding:16px 20px; display:flex; justify-content:space-between; align-items:center; gap:16px; margin-bottom:20px; flex-wrap:wrap; }
    .quick-types { display:flex; gap:8px; flex-wrap:wrap; }
    .chip { padding:8px 14px; border-radius:999px; border:1px solid var(--line); background:#fff; color:#5a6d76; font-size:13px; font-weight:600; }
    .chip.active { background:var(--primary-soft); color:var(--primary); border-color:#cde7e1; }
    .pagination { display:flex; align-items:center; justify-content:center; gap:16px; margin-top:28px; }
    @media (max-width: 1000px) { .products-layout { grid-template-columns: 1fr; } .filters { position:static; } }
  `]
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  loading = true;
  total = 0;
  page = 1;
  pageSize = 9;
  get totalPages() { return Math.max(1, Math.ceil(this.total / this.pageSize)); }

  filters: any = { q: '', type: '', categoryId: '', sort: '', minPrice: '', maxPrice: '', inStock: false, featured: false };

  constructor(private api: ApiService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.api.getCategories().subscribe({ next: c => this.categories = c });
    this.route.queryParamMap.subscribe(params => {
      this.filters.q = params.get('q') || '';
      this.filters.type = params.get('type') || '';
      this.filters.categoryId = params.get('categoryId') || '';
      this.filters.sort = params.get('sort') || '';
      this.filters.minPrice = params.get('minPrice') || '';
      this.filters.maxPrice = params.get('maxPrice') || '';
      this.filters.inStock = params.get('inStock') === 'true';
      this.filters.featured = params.get('featured') === 'true';
      this.page = Number(params.get('page') || 1);
      this.load();
    });
  }

  load() {
    this.loading = true;
    const params: any = { ...this.filters, page: this.page, pageSize: this.pageSize };
    if (!params.inStock) delete params.inStock;
    if (!params.featured) delete params.featured;
    Object.keys(params).forEach(k => { if (params[k] === '' || params[k] === null) delete params[k]; });
    this.api.getProducts(params).subscribe({
      next: res => { this.products = res.items; this.total = res.total; this.loading = false; },
      error: () => { this.products = []; this.total = 0; this.loading = false; }
    });
  }

  applyFilters() {
    this.page = 1;
    this.syncUrl();
  }

  setType(type: string) { this.filters.type = type; this.applyFilters(); }

  resetFilters() {
    this.filters = { q: '', type: '', categoryId: '', sort: '', minPrice: '', maxPrice: '', inStock: false, featured: false };
    this.applyFilters();
  }

  goPage(p: number) { this.page = p; this.syncUrl(); }

  private syncUrl() {
    const queryParams: any = { ...this.filters, page: this.page };
    Object.keys(queryParams).forEach(k => {
      const v = queryParams[k];
      if (v === '' || v === false || v === null || v === undefined || (k === 'page' && v === 1)) delete queryParams[k];
    });
    this.router.navigate([], { relativeTo: this.route, queryParams });
  }
}
