import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-bike-art',
  standalone: true,
  template: `
  <svg class="ba-svg" viewBox="0 0 320 195" xmlns="http://www.w3.org/2000/svg" aria-label="دوچرخه">
    <defs>
      <linearGradient [attr.id]="gid" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" [style.stop-color]="accent || 'var(--lp-accent)'"/>
        <stop offset="100%" [style.stop-color]="color || 'var(--lp-primary)'"/>
      </linearGradient>
    </defs>
    <ellipse cx="160" cy="182" rx="118" ry="8" fill="currentColor" opacity="0.10"/>

    <!-- back wheel -->
    <g class="ba-wheel">
      <circle cx="74" cy="132" r="46" fill="none" [attr.stroke]="tireColor" stroke-width="6"/>
      <circle cx="74" cy="132" r="39" fill="none" [attr.stroke]="rimColor" stroke-width="2"/>
      <line x1="74" y1="90" x2="74" y2="174" [attr.stroke]="spokeColor" stroke-width="1.5"/>
      <line x1="32" y1="132" x2="116" y2="132" [attr.stroke]="spokeColor" stroke-width="1.5"/>
      <line x1="44" y1="102" x2="104" y2="162" [attr.stroke]="spokeColor" stroke-width="1.2"/>
      <line x1="104" y1="102" x2="44" y2="162" [attr.stroke]="spokeColor" stroke-width="1.2"/>
      <circle cx="74" cy="132" r="5" [attr.fill]="rimColor"/>
    </g>

    <!-- front wheel -->
    <g class="ba-wheel ba-wheel-front">
      <circle cx="246" cy="132" r="46" fill="none" [attr.stroke]="tireColor" stroke-width="6"/>
      <circle cx="246" cy="132" r="39" fill="none" [attr.stroke]="rimColor" stroke-width="2"/>
      <line x1="246" y1="90" x2="246" y2="174" [attr.stroke]="spokeColor" stroke-width="1.5"/>
      <line x1="204" y1="132" x2="288" y2="132" [attr.stroke]="spokeColor" stroke-width="1.5"/>
      <line x1="216" y1="102" x2="276" y2="162" [attr.stroke]="spokeColor" stroke-width="1.2"/>
      <line x1="276" y1="102" x2="216" y2="162" [attr.stroke]="spokeColor" stroke-width="1.2"/>
      <circle cx="246" cy="132" r="5" [attr.fill]="rimColor"/>
    </g>

    <!-- frame -->
    <polyline points="74,132 124,78 192,78 246,132 146,132 124,78" fill="none" [attr.stroke]="'url(#' + gid + ')'" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="146" y1="132" x2="192" y2="78" [attr.stroke]="'url(#' + gid + ')'" stroke-width="8" stroke-linecap="round"/>
    <line x1="192" y1="78" x2="213" y2="122" [attr.stroke]="'url(#' + gid + ')'" stroke-width="6" stroke-linecap="round"/>

    <!-- seat -->
    <line x1="124" y1="78" x2="114" y2="58" [attr.stroke]="frameDark" stroke-width="5" stroke-linecap="round"/>
    <rect x="98" y="53" width="34" height="9" rx="4.5" [attr.fill]="seatColor"/>

    <!-- handlebar -->
    <line x1="192" y1="78" x2="208" y2="48" [attr.stroke]="frameDark" stroke-width="5" stroke-linecap="round"/>
    <path d="M208 48 Q225 43 235 52" fill="none" [attr.stroke]="seatColor" stroke-width="5" stroke-linecap="round"/>

    <!-- crank & pedal -->
    <circle cx="146" cy="132" r="13" fill="none" [attr.stroke]="rimColor" stroke-width="3"/>
    <circle cx="146" cy="132" r="4" [attr.fill]="'var(--lp-primary)'"/>
    <line x1="138" y1="124" x2="156" y2="141" [attr.stroke]="seatColor" stroke-width="3" stroke-linecap="round"/>
  </svg>
  `,
  styles: [`
    :host { display:block; color: var(--lp-primary); }
    .ba-svg { width:100%; height:auto; display:block; overflow:visible; }
    .ba-wheel { animation: baSpin 7s linear infinite; transform-box: view-box; transform-origin: 74px 132px; }
    .ba-wheel-front { transform-origin: 246px 132px; }
    @keyframes baSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  `]
})
export class BikeArtComponent {
  @Input() color = '';
  @Input() accent = '';
  @Input() dark = false;

  gid = 'bikeGrad_' + Math.random().toString(36).slice(2, 9);

  get tireColor(): string { return this.dark ? '#3b5a63' : '#c9ddd7'; }
  get rimColor(): string { return this.dark ? '#9ccdc4' : '#8ab8ab'; }
  get spokeColor(): string { return this.dark ? '#5f8d86' : '#b4d3c9'; }
  get frameDark(): string { return this.dark ? '#8fb3ad' : '#4b6b63'; }
  get seatColor(): string { return this.dark ? '#d7f5ef' : '#2f453f'; }
}
