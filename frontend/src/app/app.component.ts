import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './core/auth.service';
import { CartService } from './core/cart.service';
import { ToastService } from './core/toast.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
  <div class="site">
    <header class="header">
      <div class="container header-inner">
        <a class="brand" routerLink="/">
          <span class="brand-mark">🚲</span>
          <span class="brand-name">بایک‌استور</span>
        </a>

        <button class="mobile-toggle" (click)="menuOpen = !menuOpen" aria-label="منو">
          <span></span><span></span><span></span>
        </button>

                <nav class="nav" [class.open]="menuOpen">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" (click)="menuOpen=false">خانه</a>
          <a routerLink="/landing" routerLinkActive="active" (click)="menuOpen=false">سلامتی و هوای پاک</a>
          <a routerLink="/products" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" (click)="menuOpen=false">محصولات</a>
          <a routerLink="/products" [queryParams]="{type:'Bicycle'}" (click)="menuOpen=false">دوچرخه‌ها</a>
          <a routerLink="/products" [queryParams]="{type:'Scooter'}" (click)="menuOpen=false">اسکوترها</a>
          <a routerLink="/track-order" routerLinkActive="active" (click)="menuOpen=false">پیگیری سفارش</a>
          <a *ngIf="auth.isAdmin()" routerLink="/admin" routerLinkActive="active" class="admin-link" (click)="menuOpen=false">پنل مدیریت</a>
        </nav>

        <div class="header-actions">
          <a class="icon-btn" routerLink="/cart" aria-label="سبد خرید">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            <span class="cart-badge" *ngIf="cart.count() > 0">{{cart.count()}}</span>
          </a>

          <ng-container *ngIf="!auth.isLoggedIn(); else userMenu">
            <a class="btn btn-outline btn-sm hide-mobile" routerLink="/login">ورود</a>
            <a class="btn btn-primary btn-sm hide-mobile" routerLink="/register">ثبت‌نام</a>
          </ng-container>
          <ng-template #userMenu>
            <div class="user-menu">
              <button class="user-chip" (click)="userOpen = !userOpen">
                <span class="avatar">{{(auth.currentUser()?.fullName || 'U')[0]}}</span>
                <span class="hide-mobile name">{{auth.currentUser()?.fullName}}</span>
              </button>
              <div class="user-dropdown" *ngIf="userOpen">
                <div class="ud-head">
                  <strong>{{auth.currentUser()?.fullName}}</strong>
                  <span>{{auth.currentUser()?.email}}</span>
                </div>
                <a routerLink="/profile" (click)="userOpen=false">پروفایل و سفارش‌ها</a>
                <a *ngIf="auth.isAdmin()" routerLink="/admin" (click)="userOpen=false">پنل مدیریت</a>
                <button (click)="logout()">خروج از حساب</button>
              </div>
            </div>
          </ng-template>
        </div>
      </div>
    </header>

    <main class="main">
      <router-outlet></router-outlet>
    </main>

    <footer class="footer">
      <div class="container footer-grid">
        <div>
          <div class="brand footer-brand"><span class="brand-mark">🚲</span><span class="brand-name">بایک‌استور</span></div>
          <p class="muted">فروشگاه آنلاین دوچرخه و اسکوتر با انتخاب‌های متنوع، خرید امن و ارسال سریع به سراسر کشور.</p>
          <div class="trusts">
            <span>پرداخت امن</span>
            <span>ارسال سریع</span>
            <span>ضمانت اصالت</span>
          </div>
        </div>
        <div>
          <h4>دسترسی سریع</h4>
          <ul>
            <li><a routerLink="/landing">سلامتی و هوای پاک</a></li>
            <li><a routerLink="/products">همه محصولات</a></li>
            <li><a routerLink="/products" [queryParams]="{type:'Bicycle'}">دوچرخه</a></li>
            <li><a routerLink="/products" [queryParams]="{type:'Scooter'}">اسکوتر</a></li>
            <li><a routerLink="/track-order">پیگیری سفارش</a></li>
          </ul>
        </div>
        <div>
          <h4>حساب کاربری</h4>
          <ul>
            <li><a routerLink="/login">ورود</a></li>
            <li><a routerLink="/register">ثبت‌نام</a></li>
            <li><a routerLink="/cart">سبد خرید</a></li>
            <li><a routerLink="/profile">سفارش‌های من</a></li>
          </ul>
        </div>
        <div>
          <h4>تماس با ما</h4>
          <ul class="contact-list">
            <li>تهران، خیابان نمونه، پلاک ۱۲</li>
            <li>۰۲۱-۱۲۳۴۵۶۷۸</li>
            <li>support&#64;bikestore.local</li>
            <li>شنبه تا پنجشنبه، ۹ تا ۱۸</li>
          </ul>
        </div>
      </div>
      <div class="container footer-bottom">
        <span>© ۲۰۲۶ بایک‌استور. تمامی حقوق محفوظ است.</span>
        <span class="muted">ساخته‌شده با Angular + ASP.NET Core</span>
      </div>
    </footer>

    <div class="toast-wrap">
      <div class="toast" *ngFor="let t of toast.toasts()" [class.success]="t.type==='success'" [class.error]="t.type==='error'" [class.info]="t.type==='info'">
        {{t.text}}
      </div>
    </div>
  </div>
  `,
  styles: [`
    .site { min-height:100vh; display:flex; flex-direction:column; }
    .main { flex:1; }
    .header { position:sticky; top:0; z-index:100; background:rgba(255,255,255,.92); backdrop-filter: blur(10px); border-bottom:1px solid rgba(228,235,238,.8); }
    .header-inner { min-height:78px; display:flex; align-items:center; justify-content:space-between; gap:20px; padding:10px 0; }
    .brand { display:inline-flex; align-items:center; gap:10px; color:var(--text); font-weight:800; flex-shrink:0; }
    .brand-mark { width:42px; height:42px; display:inline-flex; align-items:center; justify-content:center; background:var(--primary-soft); border-radius:12px; font-size:22px; }
    .brand-name { font-size:24px; letter-spacing:-.3px; }
    .nav { display:flex; align-items:center; gap:22px; }
    .nav a { color:#51646d; font-weight:500; padding:8px 0; position:relative; }
    .nav a:hover, .nav a.active { color:var(--primary); }
    .nav a.active::after { content:''; position:absolute; right:0; left:0; bottom:-2px; height:2px; background:var(--primary); border-radius:2px; }
    .admin-link { color:var(--primary) !important; font-weight:700 !important; }
    .header-actions { display:flex; align-items:center; gap:12px; margin-right:auto; }
    .icon-btn { width:44px; height:44px; border-radius:12px; border:1px solid var(--line); background:#fff; display:inline-flex; align-items:center; justify-content:center; position:relative; color:var(--text); }
    .icon-btn:hover { border-color:#cfe0dc; color:var(--primary); background:var(--primary-soft); }
    .cart-badge { position:absolute; top:-7px; left:-7px; min-width:22px; height:22px; padding:0 5px; border-radius:999px; background:var(--primary); color:#fff; font-size:11px; font-weight:700; display:flex; align-items:center; justify-content:center; border:2px solid #fff; }
    .user-menu { position:relative; }
    .user-chip { display:inline-flex; align-items:center; gap:10px; padding:5px 10px 5px 14px; border:1px solid var(--line); background:#fff; border-radius:12px; color:var(--text); }
    .avatar { width:34px; height:34px; border-radius:10px; background:var(--primary-soft); color:var(--primary); display:flex; align-items:center; justify-content:center; font-weight:800; }
    .name { max-width:140px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px; font-weight:600; }
    .user-dropdown { position:absolute; top:calc(100% + 10px); left:0; width:260px; background:#fff; border:1px solid var(--line); border-radius:16px; box-shadow:var(--shadow-lg); padding:10px; }
    .ud-head { padding:10px 10px 12px; border-bottom:1px solid var(--line); margin-bottom:6px; }
    .ud-head strong, .ud-head span { display:block; }
    .ud-head span { color:var(--muted); font-size:13px; margin-top:2px; direction:ltr; text-align:right; }
    .user-dropdown a, .user-dropdown button { display:block; width:100%; text-align:right; padding:10px 12px; border-radius:10px; border:0; background:transparent; color:var(--text); font-size:14px; }
    .user-dropdown a:hover, .user-dropdown button:hover { background:#f6f9fa; color:var(--primary); }
    .mobile-toggle { display:none; width:44px; height:44px; border:1px solid var(--line); background:#fff; border-radius:12px; padding:10px; flex-direction:column; justify-content:center; gap:4px; }
    .mobile-toggle span { display:block; height:2px; background:#41545d; border-radius:2px; }
    .footer { margin-top:40px; background:#fff; border-top:1px solid var(--line); padding:56px 0 0; }
    .footer-grid { display:grid; grid-template-columns: 1.4fr 1fr 1fr 1.2fr; gap:32px; }
    .footer-brand { margin-bottom:16px; }
    .footer h4 { margin:0 0 16px; font-size:16px; }
    .footer ul { list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:10px; }
    .footer a, .footer li { color:#5f717a; font-size:14px; }
    .footer a:hover { color:var(--primary); }
    .trusts { display:flex; gap:10px; flex-wrap:wrap; margin-top:18px; }
    .trusts span { background:#f6f9fa; border:1px solid var(--line); color:#52656e; padding:8px 12px; border-radius:999px; font-size:12px; font-weight:600; }
    .footer-bottom { margin-top:36px; padding:18px 0 28px; border-top:1px solid var(--line); display:flex; justify-content:space-between; gap:16px; flex-wrap:wrap; font-size:14px; color:#5f717a; }
    @media (max-width: 1100px) {
      .mobile-toggle { display:inline-flex; margin-right:auto; }
      .nav { display:none; position:absolute; top:calc(100% + 1px); right:0; left:0; background:#fff; border-bottom:1px solid var(--line); padding:16px 24px 24px; flex-direction:column; align-items:stretch; gap:4px; box-shadow:var(--shadow); }
      .nav.open { display:flex; }
      .nav a { padding:12px 0; border-bottom:1px solid #f1f5f7; }
      .nav a:last-child { border-bottom:0; }
      .nav a.active::after { display:none; }
      .header-actions { margin-right:0; }
    }
    @media (max-width: 900px) { .footer-grid { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 640px) {
      .hide-mobile { display:none !important; }
      .footer-grid { grid-template-columns: 1fr; gap:24px; }
      .brand-name { font-size:21px; }
      .user-dropdown { left:-10px; }
    }
  `]
})
export class AppComponent {
  menuOpen = false;
  userOpen = false;
  constructor(public auth: AuthService, public cart: CartService, public toast: ToastService) {}

  logout() {
    this.userOpen = false;
    this.auth.logout();
    this.toast.info('از حساب کاربری خارج شدید.');
  }
}
