import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'toman', standalone: true })
export class TomanPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value === null || value === undefined) return '-';
    return new Intl.NumberFormat('fa-IR').format(value) + ' تومان';
  }
}

@Pipe({ name: 'jalaliDate', standalone: true })
export class JalaliDatePipe implements PipeTransform {
  transform(value: string | Date | null | undefined, withTime = false): string {
    if (!value) return '-';
    const d = typeof value === 'string' ? new Date(value) : value;
    if (isNaN(d.getTime())) return '-';
    const opts: Intl.DateTimeFormatOptions = withTime
      ? { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }
      : { year: 'numeric', month: '2-digit', day: '2-digit' };
    return new Intl.DateTimeFormat('fa-IR', opts).format(d);
  }
}

@Pipe({ name: 'statusFa', standalone: true })
export class StatusFaPipe implements PipeTransform {
  private map: Record<string, string> = {
    PendingPayment: 'در انتظار پرداخت',
    Paid: 'پرداخت شده',
    Processing: 'در حال پردازش',
    Shipped: 'ارسال شده',
    Delivered: 'تحویل داده شده',
    Cancelled: 'لغو شده',
    Refunded: 'مرجوع شده',
    Pending: 'در انتظار',
    Failed: 'ناموفق'
  };
  transform(value: string | null | undefined): string {
    if (!value) return '-';
    return this.map[value] || value;
  }
}

@Pipe({ name: 'productTypeFa', standalone: true })
export class ProductTypeFaPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value) return '-';
    return value === 'Bicycle' ? 'دوچرخه' : value === 'Scooter' ? 'اسکوتر' : value;
  }
}
