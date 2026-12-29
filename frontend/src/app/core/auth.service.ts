import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { AuthResponse, User } from './models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly tokenKey = 'bikestore_token';
  private readonly userKey = 'bikestore_user';
  currentUser = signal<User | null>(this.readUser());
  isLoggedIn = computed(() => !!this.currentUser());
  isAdmin = computed(() => this.currentUser()?.role === 'Admin');

  constructor(private http: HttpClient, private router: Router) {}

  get token(): string | null { return localStorage.getItem(this.tokenKey); }

  login(email: string, password: string) {
    return this.http.post<AuthResponse>('/api/auth/login', { email, password }).pipe(tap(res => this.setSession(res)));
  }

  register(payload: { fullName: string; email: string; password: string; phone?: string; address?: string }) {
    return this.http.post<AuthResponse>('/api/auth/register', payload).pipe(tap(res => this.setSession(res)));
  }

  me() {
    return this.http.get<User>('/api/auth/me').pipe(tap(u => {
      this.currentUser.set(u);
      localStorage.setItem(this.userKey, JSON.stringify(u));
    }));
  }

  logout(returnUrl?: string) {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.currentUser.set(null);
    this.router.navigate(['/login'], { queryParams: returnUrl ? { returnUrl } : {} });
  }

  setSession(res: AuthResponse) {
    localStorage.setItem(this.tokenKey, res.token);
    localStorage.setItem(this.userKey, JSON.stringify(res.user));
    this.currentUser.set(res.user);
  }

  private readUser(): User | null {
    try {
      const raw = localStorage.getItem(this.userKey);
      return raw ? JSON.parse(raw) as User : null;
    } catch { return null; }
  }
}
