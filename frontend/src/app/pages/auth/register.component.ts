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
      <div class="auth-icon">✨</div>
      <h1>ایجاد حساب کاربری</h1>
      <p class="muted">برای خرید سریع‌تر و پیگیری سفارش ثبت‌نام کنید.</p>

      <form (ngSubmit)="register()" class="auth-form">
        <div class="form-group">
          <label>نام و نام خانوادگی *</label>
          <input name="fullName" [(ngModel)]="form.fullName" required placeholder="نام کامل">
        </div>
        <div class="form-group">
          <label>ایمیل *</label>
          <input type="email" name="email" [(ngModel)]="form.email" required dir="ltr" placeholder="example&#64;email.com">
        </div>
        <div class="form-group">
          <label>شماره تماس</label>
          <input name="phone" [(ngModel)]="form.phone" dir="ltr" placeholder="۰۹۱۲xxxxxxx">
        </div>
        <div class="form-group">
          <label>رمز عبور (حداقل ۶ کاراکتر) *</label>
          <input type="password" name="password" [(ngModel)]="form.password" required dir="ltr" placeholder="••••••••">
        </div>

        <div class="alert alert-danger" *ngIf="error">{{error}}</div>
        <button type="submit" class="btn btn-primary btn-block" [disabled]="loading">{{loading ? 'در حال ثبت...' : 'ثبت‌نام'}}</button>
      </form>

      <p class="auth-foot">قبلاً ثبت‌نام کرده‌اید؟ <a routerLink="/login">وارد شوید</a></p>
    </div>
  </section>
  `,
  styles: [`
    .auth-section { min-height: calc(100vh - 140px); display:flex; align-items:center; justify-content:center; padding:40px 16px; background: linear-gradient(180deg, #eef7f5 0%, #f6f8fb 100%); }
    .auth-card { width:100%; max-width:460px; padding:34px; text-align:center; }
    .auth-icon { width:64px; height:64px; border-radius:18px; background:var(--primary-soft); display:flex; align-items:center; justify-content:center; font-size:32px; margin:0 auto 16px; }
    .auth-card h1 { margin:0; font-size:26px; }
    .auth-card p.muted { margin:10px 0 24px; font-size:14px; }
    .auth-form { text-align:right; }
    .auth-foot { margin-top:20px !important; color:var(--muted); font-size:14px; }
    .auth-foot a { color:var(--primary); font-weight:700; }
  `]
})
export class RegisterComponent {
  form = { fullName: '', email: '', phone: '', password: '', address: '' };
  error = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router, private route: ActivatedRoute) {}

  register() {
    this.error = '';
    this.loading = true;
    this.auth.register(this.form).subscribe({
      next: () => {
        this.loading = false;
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
        this.router.navigateByUrl(returnUrl || '/');
      },
      error: err => {
        this.loading = false;
        this.error = err?.error?.message || 'ثبت‌نام ناموفق بود.';
      }
    });
  }
}

