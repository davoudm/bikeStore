import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/api.service';
import { JalaliDatePipe } from '../../shared/pipes';

@Component({
  standalone: true,
  imports: [CommonModule, JalaliDatePipe],
  template: `
  <h1 style="margin-top:0">کاربران و مشتریان</h1>
  <div class="card table-wrap">
    <table>
      <thead><tr><th>نام</th><th>ایمیل</th><th>تلفن</th><th>نقش</th><th>تعداد سفارش</th><th>تاریخ عضویت</th></tr></thead>
      <tbody>
        <tr *ngFor="let u of users">
          <td><strong>{{u.fullName}}</strong></td>
          <td dir="ltr" style="text-align:right">{{u.email}}</td>
          <td>{{u.phone || '-'}}</td>
          <td><span class="badge" [class.badge-primary]="u.role==='Admin'">{{u.role === 'Admin' ? 'مدیر' : 'مشتری'}}</span></td>
          <td>{{u.ordersCount}}</td>
          <td>{{u.createdAt | jalaliDate}}</td>
        </tr>
      </tbody>
    </table>
  </div>
  `
})
export class AdminUsersComponent implements OnInit {
  users: any[] = [];
  constructor(private api: ApiService) {}
  ngOnInit(): void { this.api.users().subscribe(u => this.users = u); }
}
