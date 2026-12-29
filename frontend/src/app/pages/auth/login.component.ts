import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
  <section class="auth-section">
    <div class="auth-card card">
      <div class="auth-icon">🚲</div>
      <h1>ورود به حساب کاربری</h1>
      <p class="muted">برای ثبت سفارش و پیگیری خرید خود وارد شوید.</p>

      <form (ngSubmit)="login()" class="auth-form">
        <div class="form-group">
          <label>ایمیل</label>
          <input type="email" name="email" [(ngModel)]="email" required dir="ltr" placeholder="example&#64;email.com">
        </div>
        <div class="form-group">
          <label>رمز عبور</label>
          <input type="password" name="password" [(ngModel)]="password" required dir="ltr" placeholder="••••••••">
        </div>

        <div class="alert alert-danger" *ngIf="error">{{error}}</div>
        <button type="submit" class="btn btn-primary btn-block" [disabled]="loading">{{loading ? 'در حال ورود...' : 'ورود'}}</button>
      </form>

      <p class="auth-foot">حساب کاربری ندارید؟ <a routerLink="/register">ثبت‌نام کنید</a></p>

      <div class="demo-box">
        <div><strong>ورود مدیر پیش‌فرض</strong></div>
        <div>ایمیل: <code>admin&#64;bikestore.local</code></div>
        <div>رمز عبور: <code>Admin&#64;12345</code></div>
      </div>
    </div>
  </section>
  `,
  styles: [`
    .auth-section { min-height: calc(100vh - 140px); display:flex; align-items:center; justify-content:center; padding:40px 16px; background: linear-gradient(180deg, #eef7f5 0%, #f6f8fb 100%); }
    .auth-card { width:100%; max-width:440px; padding:34px; text-align:center; }
    .auth-icon { width:64px; height:64px; border-radius:18px; background:var(--primary-soft); display:flex; align-items:center; justify-content:center; font-size:32px; margin:0 auto 16px; }
    .auth-card h1 { margin:0; font-size:26px; }
    .auth-card p.muted { margin:10px 0 24px; font-size:14px; }
    .auth-form { text-align:right; }
    .auth-foot { margin-top:20px !important; color:var(--muted); font-size:14px; }
    .auth-foot a { color:var(--primary); font-weight:700; }
    .demo-box { margin-top:24px; background:#f8fbfb; border:1px dashed #cfe0dc; border-radius:14px; padding:14px; font-size:13px; color:#52656e; text-align:right; line-height:1.9; direction:ltr; }
    .demo-box strong { color:var(--text); }
  `]
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router, private route: ActivatedRoute) {}

  login() {
    this.error = '';
    this.loading = true;
    this.auth.login(this.email, this.password).subscribe({
      next: (res) => {
        this.loading = false;
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
        if (returnUrl) { this.router.navigateByUrl(returnUrl); return; }
        this.router.navigate([res.user.role === 'Admin' ? '/admin' : '/']);
      },
      error: err => {
        this.loading = false;
        this.error = err?.error?.message || 'ورود ناموفق بود.';
      }
    });
  }
}

