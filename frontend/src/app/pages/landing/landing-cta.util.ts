import { Router } from '@angular/router';
import { LandingContent } from '../../core/models';

export function handleLandingCta(ev: Event, url: string | undefined, router: Router, interactive = true): void {
  ev.preventDefault();
  if (!interactive) return;
  const u = (url || '/products').trim();
  if (!u) return;
  if (u.startsWith('#')) {
    const el = document.getElementById(u.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  if (u.startsWith('/')) {
    router.navigateByUrl(u);
  } else if (u.startsWith('http://') || u.startsWith('https://')) {
    window.open(u, '_blank', 'noopener');
  } else {
    router.navigateByUrl('/' + u);
  }
}

export function templateVars(d: LandingContent): Record<string, string> {
  return {
    '--lp-primary': d.primaryColor || '#0f766e',
    '--lp-accent': d.accentColor || '#38bdf8',
    '--lp-bg': d.bgColor || '#f3fbf8'
  };
}
