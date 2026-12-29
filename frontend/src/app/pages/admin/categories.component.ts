import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/api.service';
import { Category } from '../../core/models';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="page-head">
    <h1>مدیریت دسته‌بندی‌ها</h1>
    <button class="btn btn-primary" (click)="openCreate()">+ دسته جدید</button>
  </div>

  <div class="cat-grid">
    <div class="card cat-card" *ngFor="let c of categories">
      <img [src]="c.imageUrl || fallback" [alt]="c.name">
      <div class="body">
        <h3>{{c.name}}</h3>
        <p class="muted">{{c.description}}</p>
        <div class="meta"><span>{{c.productCount}} محصول</span><code>{{c.slug}}</code></div>
        <div class="btns">
          <button class="btn btn-outline btn-sm" (click)="edit(c)">ویرایش</button>
          <button class="btn btn-danger btn-sm" (click)="remove(c)">حذف</button>
        </div>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" *ngIf="modalOpen" (click)="modalOpen=false">
    <div class="modal card card-pad" (click)="$event.stopPropagation()">
      <h3 style="margin-top:0">{{editingId ? 'ویرایش دسته' : 'دسته‌بندی جدید'}}</h3>
      <div class="form-group"><label>نام دسته *</label><input [(ngModel)]="form.name"></div>
      <div class="form-group"><label>اسلاگ (اختیاری)</label><input [(ngModel)]="form.slug" dir="ltr"></div>
      <div class="form-group"><label>توضیحات</label><input [(ngModel)]="form.description"></div>
      <div class="form-group"><label>آدرس تصویر</label><input [(ngModel)]="form.imageUrl" dir="ltr"></div>
      <div class="btns">
        <button class="btn btn-primary" (click)="save()">ذخیره</button>
        <button class="btn btn-light" (click)="modalOpen=false">انصراف</button>
      </div>
    </div>
  </div>
  `,
  styles: [`
    .page-head { display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:12px; }
    .page-head h1 { margin:0; }
    .cat-grid { display:grid; grid-template-columns: repeat(3, 1fr); gap:20px; }
    .cat-card { overflow:hidden; } .cat-card img { width:100%; height:160px; object-fit:cover; }
    .body { padding:18px; } .body h3 { margin:0 0 6px; }
    .meta { display:flex; justify-content:space-between; font-size:13px; color:var(--muted); margin:10px 0; }
    .btns { display:flex; gap:8px; margin-top:12px; flex-wrap:wrap; }
    .modal-backdrop { position:fixed; inset:0; background:rgba(15,23,32,.45); z-index:1000; display:flex; align-items:center; justify-content:center; padding:20px; }
    .modal { width:min(520px, 100%); }
    @media (max-width: 1100px) { .cat-grid { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 640px) { .cat-grid { grid-template-columns: 1fr; } }
  `]
})
export class AdminCategoriesComponent implements OnInit {
  categories: Category[] = [];
  modalOpen = false;
  editingId?: number;
  form: any = { name: '', slug: '', description: '', imageUrl: '' };
  fallback = '/assets/images/fallback.svg';

  constructor(private api: ApiService) {}
  ngOnInit(): void { this.load(); }
  load() { this.api.getCategories().subscribe(c => this.categories = c); }

  openCreate() { this.editingId = undefined; this.form = { name: '', slug: '', description: '', imageUrl: '' }; this.modalOpen = true; }
  edit(c: Category) { this.editingId = c.id; this.form = { name: c.name, slug: c.slug, description: c.description || '', imageUrl: c.imageUrl || '' }; this.modalOpen = true; }

  save() {
    const obs = this.editingId ? this.api.updateCategory(this.editingId, this.form) : this.api.createCategory(this.form);
    obs.subscribe({
      next: () => { this.modalOpen = false; this.load(); },
      error: err => alert(err?.error?.message || 'خطا در ذخیره دسته')
    });
  }

  remove(c: Category) {
    if (!confirm(`حذف دسته «${c.name}»؟`)) return;
    this.api.deleteCategory(c.id).subscribe({
      next: () => this.load(),
      error: err => alert(err?.error?.message || 'خطا در حذف دسته')
    });
  }
}
