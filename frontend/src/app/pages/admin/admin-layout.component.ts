import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
  <div class="container admin-wrap">
    <div class="admin-shell">
      <aside class="admin-side card">
        <div class="side-head">
          <h2>پنل مدیریت</h2>
          <p>بایک‌استور</p>
        </div>
        <nav class="side-nav">
          <a routerLink="/admin" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">داشبورد</a>
          <a routerLink="/admin/orders" routerLinkActive="active">سفارش‌ها</a>
          <a routerLink="/admin/products" routerLinkActive="active">محصولات</a>
          <a routerLink="/admin/categories" routerLinkActive="active">دسته‌بندی‌ها</a>
          <a routerLink="/admin/users" routerLinkActive="active">مشتریان</a>
          <a routerLink="/admin/landing" routerLinkActive="active">لندینگ سایت 🎨</a>
        </nav>
      </aside>
      <div class="admin-content">
        <router-outlet></router-outlet>
      </div>
    </div>
  </div>
  `,
  styles: [`
    .admin-wrap { padding:32px 0 56px; }
    .admin-shell { display:grid; grid-template-columns: 260px 1fr; gap:24px; align-items:start; }
    .admin-side { position:sticky; top:96px; overflow:hidden; }
    .side-head { padding:22px; background:linear-gradient(135deg, #0f766e, #115e59); color:#fff; }
    .side-head h2 { margin:0; font-size:20px; }
    .side-head p { margin:4px 0 0; color:#cdeee8; font-size:13px; }
    .side-nav { display:flex; flex-direction:column; padding:10px; }
    .side-nav a { padding:12px 16px; border-radius:10px; color:#4b6069; font-weight:500; font-size:15px; }
    .side-nav a:hover { background:#f5f9fa; color:var(--primary); }
    .side-nav a.active { background:var(--primary-soft); color:var(--primary); font-weight:700; }
    @media (max-width: 900px) { .admin-shell { grid-template-columns: 1fr; } .admin-side { position:static; } .side-nav { flex-direction:row; flex-wrap:wrap; } }
  `]
})
export class AdminLayoutComponent {}
