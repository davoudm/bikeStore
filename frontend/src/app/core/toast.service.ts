import { Injectable, signal } from '@angular/core';

export interface Toast { id: number; text: string; type: 'success'|'error'|'info'; }

@Injectable({ providedIn: 'root' })
export class ToastService {
  toasts = signal<Toast[]>([]);
  private id = 1;
  show(text: string, type: Toast['type'] = 'info') {
    const t = { id: this.id++, text, type };
    this.toasts.update(v => [...v, t]);
    setTimeout(() => this.dismiss(t.id), 3200);
  }
  success(text: string) { this.show(text, 'success'); }
  error(text: string) { this.show(text, 'error'); }
  info(text: string) { this.show(text, 'info'); }
  dismiss(id: number) { this.toasts.update(v => v.filter(x => x.id !== id)); }
}
