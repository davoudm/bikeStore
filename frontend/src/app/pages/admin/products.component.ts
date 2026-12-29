import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/api.service';
import { Category, Product } from '../../core/models';
import { TomanPipe, ProductTypeFaPipe } from '../../shared/pipes';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, TomanPipe, ProductTypeFaPipe],
  template: `
  <div class="page-head">
    <h1>مدیریت محصولات</h1>
    <button class="btn btn-primary" (click)="openCreate()">+ افزودن محصول</button>
  </div>

  <div class="toolbar card">
    <input [(ngModel)]="q" placeholder="جستجوی نام یا برند..." (keyup.enter)="load()">
    <select [(ngModel)]="type" (change)="load()">
      <option value="">همه انواع</option>
      <option value="Bicycle">دوچرخه</option>
      <option value="Scooter">اسکوتر</option>
    </select>
    <button class="btn btn-outline" (click)="load()">جستجو</button>
  </div>

  <div class="card table-wrap">
    <table>
      <thead><tr><th>تصویر</th><th>نام</th><th>نوع</th><th>قیمت</th><th>موجودی</th><th>وضعیت</th><th>عملیات</th></tr></thead>
      <tbody>
        <tr *ngFor="let p of products">
          <td><img [src]="p.imageUrl" style="width:64px;height:54px;object-fit:cover;border-radius:10px" [alt]="p.name"></td>
          <td><strong>{{p.name}}</strong><div class="muted" style="font-size:12px">{{p.brand}} | {{p.categoryName}}</div></td>
          <td>{{p.type | productTypeFa}}</td>
          <td class="price">{{p.finalPrice | toman}}</td>
          <td><span [style.color]="p.stock<=3 ? '#dc2626' : 'inherit'">{{p.stock}}</span></td>
          <td><span class="badge" [class.badge-success]="p.isActive" [class.badge-danger]="!p.isActive">{{p.isActive ? 'فعال' : 'غیرفعال'}}</span></td>
          <td>
            <div class="row-btns">
              <button class="btn btn-outline btn-sm" (click)="edit(p)">ویرایش</button>
              <button class="btn btn-danger btn-sm" (click)="remove(p)">حذف</button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="modal-backdrop" *ngIf="modalOpen" (click)="closeModal()">
    <div class="modal card card-pad" (click)="$event.stopPropagation()">
      <div class="modal-head">
        <h3>{{editingId ? 'ویرایش محصول' : 'افزودن محصول جدید'}}</h3>
        <button class="close" (click)="closeModal()">×</button>
      </div>
      <div class="form-grid" style="margin-top:14px">
        <div class="form-group"><label>نام محصول *</label><input [(ngModel)]="form.name"></div>
        <div class="form-group"><label>اسلاگ (اختیاری)</label><input [(ngModel)]="form.slug" dir="ltr" placeholder="slug-optional"></div>
        <div class="form-group"><label>نوع محصول *</label><select [(ngModel)]="form.type"><option value="Bicycle">دوچرخه</option><option value="Scooter">اسکوتر</option></select></div>
        <div class="form-group"><label>دسته‌بندی *</label><select [(ngModel)]="form.categoryId"><option *ngFor="let c of categories" [value]="c.id">{{c.name}}</option></select></div>
        <div class="form-group"><label>برند *</label><input [(ngModel)]="form.brand"></div>
        <div class="form-group"><label>رنگ</label><input [(ngModel)]="form.color"></div>
        <div class="form-group"><label>قیمت (تومان) *</label><input type="number" [(ngModel)]="form.price"></div>
        <div class="form-group"><label>قیمت فروش ویژه</label><input type="number" [(ngModel)]="form.discountPrice"></div>
        <div class="form-group"><label>موجودی *</label><input type="number" [(ngModel)]="form.stock"></div>
        <div class="form-group"><label>سایز / قاب</label><input [(ngModel)]="form.size"></div>
        <div class="form-group"><label>نوع موتور</label><select [(ngModel)]="form.motorType"><option value="None">بدون موتور</option><option value="Electric">برقی</option><option value="Gas">بنزینی</option></select></div>
        <div class="form-group"><label>برد (کیلومتر)</label><input type="number" [(ngModel)]="form.rangeKm"></div>
        <div class="form-group full"><label>آدرس تصویر (URL)</label><input [(ngModel)]="form.imageUrl" dir="ltr"></div>
        <div class="form-group full"><label>توضیحات</label><textarea rows="3" [(ngModel)]="form.description"></textarea></div>
        <div class="form-group"><label class="chk"><input type="checkbox" [(ngModel)]="form.isFeatured"> محصول ویژه</label></div>
        <div class="form-group"><label class="chk"><input type="checkbox" [(ngModel)]="form.isActive"> فعال باشد</label></div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary" (click)="save()" [disabled]="saving">{{saving ? 'در حال ذخیره...' : 'ذخیره' }}</button>
        <button class="btn btn-light" (click)="closeModal()">انصراف</button>
      </div>
    </div>
  </div>
  `,
  styles: [`
    .page-head { display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:12px; }
    .page-head h1 { margin:0; }
    .toolbar { padding:14px; display:grid; grid-template-columns: 1fr 200px auto; gap:10px; margin-bottom:20px; }
    .row-btns { display:flex; gap:8px; flex-wrap:wrap; }
    .modal-backdrop { position:fixed; inset:0; background:rgba(15,23,32,.45); z-index:1000; display:flex; align-items:center; justify-content:center; padding:20px; overflow:auto; }
    .modal { width:min(820px, 100%); max-height:90vh; overflow:auto; }
    .modal-head { display:flex; justify-content:space-between; align-items:center; }
    .modal-head h3 { margin:0; font-size:22px; }
    .close { border:0; background:none; font-size:28px; color:var(--muted); }
    .chk { display:flex; align-items:center; gap:8px; } .chk input { width:auto; }
    .modal-actions { display:flex; gap:10px; margin-top:14px; flex-wrap:wrap; }
    @media (max-width: 700px) { .toolbar { grid-template-columns: 1fr; } }
  `]
})
export class AdminProductsComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  q = '';
  type = '';
  modalOpen = false;
  editingId?: number;
  saving = false;
  form: any = this.emptyForm();

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getCategories().subscribe(c => this.categories = c);
    this.load();
  }

  load() {
    this.api.getProducts({ q: this.q, type: this.type, pageSize: 60, includeInactive: true }).subscribe(r => this.products = r.items);
  }

  emptyForm() {
    return { name: '', slug: '', description: '', type: 'Bicycle', brand: '', price: 0, discountPrice: null, stock: 10, color: '', size: '', motorType: 'None', rangeKm: null, imageUrl: '', gallery: '', isFeatured: false, isActive: true, categoryId: 1 };
  }

  openCreate() {
    this.editingId = undefined;
    this.form = this.emptyForm();
    this.form.categoryId = this.categories[0]?.id || 1;
    this.modalOpen = true;
  }

  edit(p: Product) {
    this.editingId = p.id;
    this.form = { ...p, discountPrice: p.discountPrice ?? null, rangeKm: p.rangeKm ?? null };
    this.modalOpen = true;
  }

  closeModal() { this.modalOpen = false; }

  save() {
    this.saving = true;
    const payload = { ...this.form, categoryId: Number(this.form.categoryId), price: Number(this.form.price), stock: Number(this.form.stock), discountPrice: this.form.discountPrice ? Number(this.form.discountPrice) : null, rangeKm: this.form.rangeKm ? Number(this.form.rangeKm) : null };
    const obs = this.editingId ? this.api.updateProduct(this.editingId, payload) : this.api.createProduct(payload);
    obs.subscribe({
      next: () => { this.saving = false; this.closeModal(); this.load(); },
      error: err => { this.saving = false; alert(err?.error?.message || 'خطا در ذخیره محصول'); }
    });
  }

  remove(p: Product) {
    if (!confirm(`آیا از حذف «${p.name}» مطمئن هستید؟`)) return;
    this.api.deleteProduct(p.id).subscribe({
      next: () => this.load(),
      error: err => alert(err?.error?.message || 'خطا در حذف')
    });
  }
}
