import { Component, Input, HostListener, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LandingContent } from '../../../core/models';
import { defaultLandingContent } from '../../../core/landing.defaults';
import { TiltSceneDirective } from '../tilt-scene.directive';
import { handleLandingCta } from '../landing-cta.util';

@Component({
  selector: 'app-lp-davoud',
  standalone: true,
  imports: [CommonModule, TiltSceneDirective],
  template: `
  <div class="lp-wrap lp-dav lp-davoud" [style.--lp-primary]="data.primaryColor" [style.--lp-accent]="data.accentColor" [style.--lp-bg]="data.bgColor">

    <!-- ================= HERO: 3D Cyclist + Clean Air Trail ================= -->
    <section class="lp-dav-hero">
      <div class="lp-dav-hero-bg" aria-hidden="true">
        <span class="lp-dav-blob db1"></span>
        <span class="lp-dav-blob db2"></span>
        <span class="lp-dav-mesh"></span>
      </div>

      <div class="lp-container lp-dav-hero-inner">
        <div class="lp-dav-hero-copy">
          <p class="lp-badge" *ngIf="data.badge"><span class="lp-dot"></span>{{data.badge}}</p>
          <h1>
            {{data.heroTitle}}
            <span class="lp-grad">{{data.heroHighlight}}</span>
            {{data.heroAfter}}
          </h1>
          <p class="lp-lead">{{data.heroSubtitle}}</p>
          <div class="lp-actions">
            <a href="{{data.primaryCtaLink}}" class="lp-btn lp-btn-primary lp-btn-lg" (click)="cta($event, data.primaryCtaLink)">
              {{data.primaryCtaText || 'انتخاب دوچرخه'}}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            </a>
            <a *ngIf="data.secondaryCtaText" [href]="data.secondaryCtaLink || '#benefits'" class="lp-btn lp-btn-outline lp-btn-lg" (click)="cta($event, data.secondaryCtaLink)">{{data.secondaryCtaText}}</a>
          </div>

          <div class="lp-dav-stats" *ngIf="data.stats?.length">
            <div class="lp-dav-stat" *ngFor="let s of data.stats">
              <strong>{{s.value}}</strong>
              <span>{{s.label}}</span>
            </div>
          </div>
        </div>

        <div class="lp-dav-scene-wrap">
          <div class="lp-dav-zoom">
            <div class="lp-dav-tilt" appTiltScene [tiltMax]="11" role="img" aria-label="دوچرخه‌سواری که در حال رکاب زدن است و ردی از هوای پاک به جا می‌گذارد">

              <!-- Depth -160: atmosphere glow -->
              <div class="lp-dav-skyglow" aria-hidden="true"></div>

              <!-- Depth -135: morning sun with orbit rings -->
              <div class="lp-dav-sun-wrap" aria-hidden="true">
                <div class="lp-dav-sun-ring r1"></div>
                <div class="lp-dav-sun-ring r2"></div>
                <div class="lp-dav-sun"></div>
              </div>

              <!-- Depth -120 / -95: city skyline being cleaned -->
              <svg class="lp-dav-city lc-far" viewBox="0 0 620 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                <path d="M0 150 V96 H26 V70 H58 V104 H86 V52 H118 V86 H146 V64 H180 V110 H208 V40 H242 V78 H274 V58 H308 V96 H340 V48 H376 V90 H410 V68 H444 V108 H476 V56 H510 V84 H546 V74 H580 V102 H620 V150 Z"/>
              </svg>
              <svg class="lp-dav-city lc-near" viewBox="0 0 620 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                <path d="M0 150 V116 H40 V88 H74 V120 H110 V98 H148 V124 H190 V92 H228 V118 H270 V104 H312 V126 H352 V94 H396 V116 H440 V100 H486 V124 H530 V98 H572 V118 H620 V150 Z"/>
              </svg>

              <!-- Depth -80 / -45: soft clouds -->
              <div class="lp-dav-cloud cc1" aria-hidden="true"></div>
              <div class="lp-dav-cloud cc2" aria-hidden="true"></div>

              <!-- 3D perspective road & clean lane -->
              <div class="lp-dav-ground-wrap" aria-hidden="true">
                <div class="lp-dav-ground">
                  <div class="lp-dav-lane"></div>
                  <div class="lp-dav-lane-glow"></div>
                  <div class="lp-dav-smog-patch"></div>
                </div>
              </div>

              <!-- Depth -35: back wind ribbons -->
              <svg class="lp-dav-wind w-back" viewBox="0 0 560 500" aria-hidden="true">
                <defs>
                  <linearGradient id="davWindBackG" x1="1" y1="0" x2="0" y2="0">
                    <stop offset="0" style="stop-color:var(--lp-primary)" stop-opacity="0.75"/>
                    <stop offset="0.55" style="stop-color:var(--lp-accent)" stop-opacity="0.45"/>
                    <stop offset="1" style="stop-color:var(--lp-accent)" stop-opacity="0"/>
                  </linearGradient>
                </defs>
                <path class="wb1" d="M198 262 C136 242 72 248 -28 268" fill="none" stroke="url(#davWindBackG)" stroke-width="26" stroke-linecap="round"/>
                <path class="wb2 flow-dash slow" d="M212 214 C150 192 86 198 -20 222" fill="none" stroke="url(#davWindBackG)" stroke-width="10" stroke-linecap="round"/>
                <path class="wb3" d="M164 344 C104 336 44 350 -28 362" fill="none" stroke="url(#davWindBackG)" stroke-width="20" stroke-linecap="round"/>
              </svg>

              <!-- Dissolving grey mist -> fresh leaves/bubbles along the wake -->
              <div class="lp-dav-wake-items" aria-hidden="true">
                <span class="lp-dav-mist m1"></span>
                <span class="lp-dav-mist m2"></span>

                <svg class="lp-dav-leaf lf1" viewBox="0 0 32 32"><path d="M27 5C16 4 6 10 5 20c-1 6 4 9 9 8C24 26 29 15 27 5Z" fill="var(--lp-primary)"/><path d="M7 26L24 8" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".7"/></svg>
                <svg class="lp-dav-leaf lf2" viewBox="0 0 32 32"><path d="M27 5C16 4 6 10 5 20c-1 6 4 9 9 8C24 26 29 15 27 5Z" fill="var(--lp-accent)"/><path d="M7 26L24 8" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".7"/></svg>
                <svg class="lp-dav-leaf lf3" viewBox="0 0 32 32"><path d="M27 5C16 4 6 10 5 20c-1 6 4 9 9 8C24 26 29 15 27 5Z" fill="var(--lp-primary)"/><path d="M7 26L24 8" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".7"/></svg>
                <svg class="lp-dav-leaf lf4" viewBox="0 0 32 32"><path d="M27 5C16 4 6 10 5 20c-1 6 4 9 9 8C24 26 29 15 27 5Z" fill="#34d399"/><path d="M7 26L24 8" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".7"/></svg>

                <span class="lp-dav-bubble b1"></span>
                <span class="lp-dav-bubble b2"></span>
                <span class="lp-dav-bubble b3"></span>
                <span class="lp-dav-bubble b4"></span>
                <span class="lp-dav-spark s1">✦</span>
                <span class="lp-dav-spark s2">✦</span>
              </div>

              <!-- THE CYCLIST (rides in from depth, pedals continuously) -->
              <div class="lp-dav-rider-enter">
                <div class="lp-dav-rider-bob">
                  <svg class="lp-dav-rider-svg" viewBox="0 0 560 360" aria-hidden="true">
                    <defs>
                      <linearGradient id="davJerseyG" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" style="stop-color:var(--lp-primary)"/>
                        <stop offset="1" style="stop-color:var(--lp-accent)"/>
                      </linearGradient>
                      <linearGradient id="davBeamG" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0" stop-color="#fef08a" stop-opacity="0.55"/>
                        <stop offset="1" stop-color="#fef08a" stop-opacity="0"/>
                      </linearGradient>
                    </defs>

                    <!-- Headlight beam projecting forward -->
                    <path d="M366 190 L468 164 L468 228 Z" fill="url(#davBeamG)" class="lp-dav-beam"/>

                    <!-- Rear wheel -->
                    <g>
                      <circle cx="170" cy="262" r="52" fill="none" stroke="#1e293b" stroke-width="12"/>
                      <circle cx="170" cy="262" r="45" fill="none" stroke="#cbd5e1" stroke-width="4"/>
                      <g class="lp-dav-wheel-rw">
                        <g stroke="#94a3b8" stroke-width="1.7">
                          <line x1="170" y1="262" x2="170" y2="218"/><line x1="170" y1="262" x2="170" y2="218" transform="rotate(30 170 262)"/>
                          <line x1="170" y1="262" x2="170" y2="218" transform="rotate(60 170 262)"/><line x1="170" y1="262" x2="170" y2="218" transform="rotate(90 170 262)"/>
                          <line x1="170" y1="262" x2="170" y2="218" transform="rotate(120 170 262)"/><line x1="170" y1="262" x2="170" y2="218" transform="rotate(150 170 262)"/>
                          <line x1="170" y1="262" x2="170" y2="218" transform="rotate(180 170 262)"/><line x1="170" y1="262" x2="170" y2="218" transform="rotate(210 170 262)"/>
                          <line x1="170" y1="262" x2="170" y2="218" transform="rotate(240 170 262)"/><line x1="170" y1="262" x2="170" y2="218" transform="rotate(270 170 262)"/>
                          <line x1="170" y1="262" x2="170" y2="218" transform="rotate(300 170 262)"/><line x1="170" y1="262" x2="170" y2="218" transform="rotate(330 170 262)"/>
                        </g>
                        <rect x="167" y="218" width="6" height="12" rx="2" class="lp-dav-fill-p"/>
                        <rect x="167" y="218" width="6" height="12" rx="2" class="lp-dav-fill-a" transform="rotate(120 170 262)"/>
                        <rect x="167" y="218" width="6" height="12" rx="2" class="lp-dav-fill-p" transform="rotate(240 170 262)"/>
                      </g>
                      <circle cx="170" cy="262" r="11" fill="none" stroke="#475569" stroke-width="4" stroke-dasharray="3 2"/>
                      <circle cx="170" cy="262" r="8" fill="#334155"/><circle cx="170" cy="262" r="3.5" fill="#e2e8f0"/>
                    </g>

                    <!-- Front wheel -->
                    <g>
                      <circle cx="390" cy="262" r="52" fill="none" stroke="#1e293b" stroke-width="12"/>
                      <circle cx="390" cy="262" r="45" fill="none" stroke="#cbd5e1" stroke-width="4"/>
                      <g class="lp-dav-wheel-fw">
                        <g stroke="#94a3b8" stroke-width="1.7">
                          <line x1="390" y1="262" x2="390" y2="218"/><line x1="390" y1="262" x2="390" y2="218" transform="rotate(30 390 262)"/>
                          <line x1="390" y1="262" x2="390" y2="218" transform="rotate(60 390 262)"/><line x1="390" y1="262" x2="390" y2="218" transform="rotate(90 390 262)"/>
                          <line x1="390" y1="262" x2="390" y2="218" transform="rotate(120 390 262)"/><line x1="390" y1="262" x2="390" y2="218" transform="rotate(150 390 262)"/>
                          <line x1="390" y1="262" x2="390" y2="218" transform="rotate(180 390 262)"/><line x1="390" y1="262" x2="390" y2="218" transform="rotate(210 390 262)"/>
                          <line x1="390" y1="262" x2="390" y2="218" transform="rotate(240 390 262)"/><line x1="390" y1="262" x2="390" y2="218" transform="rotate(270 390 262)"/>
                          <line x1="390" y1="262" x2="390" y2="218" transform="rotate(300 390 262)"/><line x1="390" y1="262" x2="390" y2="218" transform="rotate(330 390 262)"/>
                        </g>
                        <rect x="387" y="218" width="6" height="12" rx="2" class="lp-dav-fill-p"/>
                        <rect x="387" y="218" width="6" height="12" rx="2" class="lp-dav-fill-a" transform="rotate(120 390 262)"/>
                        <rect x="387" y="218" width="6" height="12" rx="2" class="lp-dav-fill-p" transform="rotate(240 390 262)"/>
                      </g>
                      <circle cx="390" cy="262" r="12" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 3"/>
                      <circle cx="390" cy="262" r="8" fill="#334155"/><circle cx="390" cy="262" r="3.5" fill="#e2e8f0"/>
                    </g>

                    <!-- Far crank & far leg (behind bike frame for real depth) -->
                    <g class="lp-dav-crank-far">
                      <line x1="262" y1="262" x2="239" y2="262" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
                      <rect x="230" y="259" width="18" height="6" rx="2" fill="#1e293b"/>
                    </g>
                    <g class="lp-dav-thigh-f">
                      <line x1="211" y1="141" x2="211" y2="176" stroke="#0f172a" stroke-width="25" stroke-linecap="round"/>
                      <line x1="211" y1="170" x2="211" y2="220" stroke="#d49a72" stroke-width="18" stroke-linecap="round"/>
                      <g class="lp-dav-shin-f">
                        <path d="M204 218 Q200 242 206 264 L208 297 L215 297 L216 262 Q220 240 218 218 Z" fill="#d49a72"/>
                        <rect x="205" y="276" width="13" height="14" rx="4" fill="#e2e8f0"/>
                        <g class="lp-dav-shoe-f">
                          <path d="M198 286 Q212 283 225 291 L230 296 L229 298 L196 298 Q194 292 198 286 Z" fill="#cbd5e1"/>
                          <line x1="196" y1="298" x2="230" y2="298" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
                        </g>
                      </g>
                    </g>

                    <!-- Chain -->
                    <path d="M170 249 L262 244 A18 18 0 0 1 262 280 L170 275 A13 13 0 0 1 170 249 Z" fill="none" stroke="#64748b" stroke-width="3"/>

                    <!-- Bike frame (far stays darker for 3D thickness) -->
                    <path d="M167 260 L259 260 L221 168" fill="none" class="lp-dav-stroke-pd" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".65"/>
                    <path d="M170 262 L262 262 M170 262 L224 170" fill="none" class="lp-dav-stroke-p" stroke-width="8" stroke-linecap="round"/>
                    <path d="M262 262 L224 170" fill="none" class="lp-dav-stroke-p" stroke-width="11" stroke-linecap="round"/>
                    <path d="M358 184 L262 262" fill="none" class="lp-dav-stroke-p" stroke-width="14" stroke-linecap="round"/>
                    <path d="M355 182 L265 256" fill="none" stroke="#ffffff" stroke-opacity=".38" stroke-width="3" stroke-linecap="round"/>
                    <path d="M346 158 L225 173" fill="none" class="lp-dav-stroke-p" stroke-width="10" stroke-linecap="round"/>
                    <path d="M345 155 L360 187" stroke="#1e293b" stroke-width="13" stroke-linecap="round"/>
                    <path d="M358 186 Q374 222 390 262" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round"/>
                    <path d="M224 170 L218 150" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
                    <path d="M194 145 Q214 139 241 146 Q245 151 236 152 L198 152 Q190 150 194 145 Z" fill="#1e293b"/>
                    <path d="M346 156 L343 137 L362 137" fill="none" stroke="#334155" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M362 137 Q372 137 374 146 L370 150" fill="none" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
                    <line x1="364" y1="139" x2="374" y2="147" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
                    <g transform="rotate(-38 302 226)">
                      <rect x="294" y="207" width="15" height="35" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
                      <rect x="298" y="201" width="7" height="7" rx="2" class="lp-dav-fill-a"/>
                    </g>
                    <rect x="359" y="184" width="10" height="9" rx="3" fill="#fde047"/>

                    <!-- Chainring -->
                    <circle cx="262" cy="262" r="21" fill="#f8fafc" stroke="#475569" stroke-width="4"/>
                    <circle cx="262" cy="262" r="11" fill="none" stroke="#cbd5e1" stroke-width="2"/>

                    <!-- Far arm -->
                    <path d="M298 92 L322 118 L367 139" fill="none" stroke="#d49a72" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
                    <line x1="298" y1="92" x2="312" y2="106" class="lp-dav-stroke-pd" stroke-width="18" stroke-linecap="round"/>

                    <!-- Scarf / wind ribbon fluttering behind rider -->
                    <path class="lp-dav-scarf" d="M308 84 C286 74 264 88 236 76 C246 92 268 100 304 98 Z" fill="#38bdf8"/>

                    <!-- Torso, shorts -->
                    <path d="M204 124 C214 100 262 76 298 79 C314 81 319 96 309 109 C293 127 252 147 226 151 C209 153 198 140 204 124 Z" fill="url(#davJerseyG)"/>
                    <path d="M216 143 C244 138 282 122 302 104" fill="none" stroke="#ffffff" stroke-opacity=".3" stroke-width="5" stroke-linecap="round"/>
                    <path d="M193 122 Q216 112 236 128 L235 154 Q214 162 196 150 Z" fill="#1e293b"/>

                    <!-- Head, helmet, sunglasses -->
                    <line x1="302" y1="90" x2="316" y2="76" stroke="#eab38b" stroke-width="15" stroke-linecap="round"/>
                    <path d="M312 58 C312 43 330 40 341 49 C346 54 347 62 349 67 L354 72 L349 76 C348 84 340 88 331 87 C320 86 312 75 312 58 Z" fill="#f3c39d"/>
                    <circle cx="323" cy="69" r="5" fill="#dca37d"/>
                    <path d="M342 80 Q345 81 347 79" fill="none" stroke="#b97d56" stroke-width="1.6" stroke-linecap="round"/>
                    <path d="M320 61 L344 60 L349 64 L345 69 L333 68 L329 64 L320 63 Z" fill="#0f172a"/>
                    <path d="M338 62 L344 62" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round"/>
                    <path d="M300 58 C296 34 320 24 339 30 C351 34 358 45 355 54 L339 54 C327 50 314 52 305 61 Z" fill="#ffffff" class="lp-dav-stroke-p" stroke-width="2.5"/>
                    <path d="M314 39 L326 36 M324 45 L338 42" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
                    <path d="M304 50 C312 42 330 38 350 46" fill="none" class="lp-dav-stroke-a" stroke-width="3" stroke-linecap="round"/>
                    <path d="M320 55 L336 84" stroke="#334155" stroke-width="2.5" fill="none"/>

                    <!-- Near arm -->
                    <line x1="299" y1="92" x2="315" y2="110" class="lp-dav-stroke-p" stroke-width="22" stroke-linecap="round"/>
                    <path d="M307 101 L323 121 L368 140" fill="none" stroke="#f3c39d" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="369" cy="140" r="7.5" fill="#1e293b"/>

                    <!-- Near crank & near leg -->
                    <g class="lp-dav-crank-near">
                      <line x1="262" y1="262" x2="285" y2="262" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
                      <rect x="276" y="259" width="18" height="6" rx="2" fill="#1e293b"/>
                    </g>
                    <g class="lp-dav-thigh-n">
                      <line x1="218" y1="138" x2="218" y2="175" stroke="#1e293b" stroke-width="26" stroke-linecap="round"/>
                      <circle cx="218" cy="138" r="16" fill="#1e293b"/>
                      <line x1="218" y1="169" x2="218" y2="217" stroke="#f3c39d" stroke-width="19" stroke-linecap="round"/>
                      <g class="lp-dav-shin-n">
                        <path d="M211 214 Q207 239 213 262 L215 294 L222 294 L223 260 Q227 238 225 214 Z" fill="#f3c39d"/>
                        <rect x="212" y="274" width="13" height="14" rx="4" fill="#ffffff"/>
                        <line x1="212" y1="277" x2="225" y2="277" class="lp-dav-stroke-a" stroke-width="2.5"/>
                        <g class="lp-dav-shoe-n">
                          <path d="M205 283 Q219 280 232 288 L237 293 L236 295 L203 295 Q201 289 205 283 Z" fill="#ffffff"/>
                          <path d="M206 285 Q218 283 230 289" fill="none" class="lp-dav-stroke-p" stroke-width="3"/>
                          <line x1="203" y1="295" x2="236" y2="295" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
                        </g>
                      </g>
                    </g>
                  </svg>
                </div>
              </div>

              <!-- Depth +95: foreground clean-air streams passing IN FRONT of bike -->
              <svg class="lp-dav-wind w-front" viewBox="0 0 560 500" aria-hidden="true">
                <defs>
                  <linearGradient id="davWindFrontG" x1="1" y1="0" x2="0" y2="0">
                    <stop offset="0" style="stop-color:var(--lp-primary)" stop-opacity="0.9"/>
                    <stop offset="0.6" style="stop-color:var(--lp-accent)" stop-opacity="0.65"/>
                    <stop offset="1" style="stop-color:var(--lp-accent)" stop-opacity="0"/>
                  </linearGradient>
                </defs>
                <path class="flow-dash" d="M196 394 C132 404 66 418 -22 412" fill="none" stroke="url(#davWindFrontG)" stroke-width="6" stroke-linecap="round"/>
                <path class="flow-dash d2" d="M214 322 C152 334 92 352 -14 340" fill="none" stroke="url(#davWindFrontG)" stroke-width="5" stroke-linecap="round"/>
                <path class="flow-dash d3" d="M222 276 C164 262 102 262 8 280" fill="none" stroke="url(#davWindFrontG)" stroke-width="4" stroke-linecap="round"/>
              </svg>

              <!-- Depth +120: Floating glass HUD cards -->
              <div class="lp-dav-hud hud-aqi">
                <span class="aqi-dot"></span>
                <div><strong>هوای پاک و تازه</strong><span>شاخص کیفیت هوا: عالی</span></div>
              </div>
              <div class="lp-dav-hud hud-stat hs0" *ngIf="data.stats?.[0]">
                <strong>{{data.stats[0].value}}</strong>
                <span>{{data.stats[0].label}}</span>
              </div>
              <div class="lp-dav-hud hud-stat hs1" *ngIf="data.stats?.[1]">
                <strong>{{data.stats[1].value}}</strong>
                <span>{{data.stats[1].label}}</span>
              </div>
              <div class="lp-dav-hud hud-trail-tag">
                <span class="tag-leaf">🍃</span> رد هوای پاک
              </div>

            </div>
          </div>
        </div>
      </div>

      <div class="lp-container lp-dav-scroll-row">
        <a class="lp-scroll-hint" href="#benefits" (click)="cta($event, '#benefits')">
          <span>بیشتر ببینید</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
        </a>
      </div>
    </section>

    <!-- ================= FEATURES ================= -->
    <section class="lp-section lp-dav-features-sec" id="benefits" *ngIf="data.features?.length">
      <div class="lp-container">
        <div class="lp-head lp-center">
          <p class="lp-badge" *ngIf="data.badge"><span class="lp-dot"></span>{{data.badge}}</p>
          <h2 class="lp-title">{{data.featuresTitle}}</h2>
          <p class="lp-sub">{{data.featuresSubtitle}}</p>
        </div>
        <div class="lp-dav-cards">
          <article class="lp-dav-fcard" *ngFor="let f of data.features; let i = index">
            <div class="fc-top">
              <div class="lp-icon-box">{{f.icon}}</div>
              <span class="fc-wave" aria-hidden="true">
                <svg viewBox="0 0 64 20" fill="none"><path d="M2 14 C16 2, 26 20, 40 8 S56 6, 62 4" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>
              </span>
            </div>
            <h3>{{f.title}}</h3>
            <p>{{f.text}}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- ================= IMPACT / CLEAN TRAIL ================= -->
    <section class="lp-section lp-dav-impact-sec" *ngIf="data.impactItems?.length || data.impactTitle">
      <div class="lp-container lp-dav-impact-grid">
        <div class="lp-dav-orbit-wrap">
          <div class="lp-dav-orbit-stage" appTiltScene [tiltMax]="12">
            <div class="lp-dav-disc">
              <div class="disc-ring dr1"></div>
              <div class="disc-ring dr2"></div>
            </div>
            <div class="lp-dav-orb-core">
              <span class="core-ico">🌿</span>
              <strong>هوای پاک</strong>
            </div>
            <div class="lp-dav-orb-chip oc1" *ngIf="data.impactItems?.[0]"><span>{{data.impactItems[0].icon}}</span></div>
            <div class="lp-dav-orb-chip oc2" *ngIf="data.impactItems?.[1]"><span>{{data.impactItems[1].icon}}</span></div>
            <div class="lp-dav-orb-chip oc3" *ngIf="data.impactItems?.[2]"><span>{{data.impactItems[2].icon}}</span></div>
            <div class="lp-dav-orb-stat" *ngIf="data.stats?.[2]">
              <strong>{{data.stats[2].value}}</strong>
              <span>{{data.stats[2].label}}</span>
            </div>
          </div>
        </div>

        <div class="lp-dav-impact-copy">
          <p class="lp-badge" *ngIf="data.impactBadge"><span class="lp-dot"></span>{{data.impactBadge}}</p>
          <h2 class="lp-title">{{data.impactTitle}}</h2>
          <p class="lp-sub" style="margin-bottom:28px">{{data.impactText}}</p>
          <ul class="lp-dav-timeline">
            <li *ngFor="let it of data.impactItems">
              <span class="tl-ico">{{it.icon}}</span>
              <div>
                <strong>{{it.title}}</strong>
                <p>{{it.text}}</p>
              </div>
            </li>
          </ul>
          <a href="{{data.primaryCtaLink}}" class="lp-btn lp-btn-primary" (click)="cta($event, data.primaryCtaLink)">{{data.primaryCtaText || 'شروع کن'}}</a>
        </div>
      </div>
    </section>

    <!-- ================= STEPS (Route Journey) ================= -->
    <section class="lp-section lp-dav-steps-sec" *ngIf="data.steps?.length">
      <div class="lp-container">
        <div class="lp-head lp-center">
          <h2 class="lp-title">{{data.stepsTitle}}</h2>
        </div>
        <div class="lp-dav-steps">
          <div class="lp-dav-step" *ngFor="let st of data.steps; let i = index">
            <div class="st-head">
              <span class="st-ico">{{st.icon}}</span>
              <span class="st-num">{{stepNo(i)}}</span>
            </div>
            <h3>{{st.title}}</h3>
            <p>{{st.text}}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= FINAL CTA ================= -->
    <section class="lp-dav-cta-wrap">
      <div class="lp-container">
        <div class="lp-dav-cta">
          <svg class="cta-lines" viewBox="0 0 900 320" preserveAspectRatio="none" aria-hidden="true">
            <path d="M-40 230 C180 160 360 280 560 190 S820 90 960 130" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="22" stroke-linecap="round"/>
            <path d="M-40 150 C200 80 420 210 640 110 S860 40 960 60" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="12" stroke-linecap="round"/>
            <path d="M-40 280 C220 240 430 320 700 230 S880 180 960 190" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="8" stroke-linecap="round"/>
          </svg>
          <div class="cta-content">
            <h2>{{data.ctaTitle}} <span>{{data.ctaHighlight}}</span></h2>
            <p>{{data.ctaText}}</p>
            <div class="lp-actions cta-btns">
              <a href="{{data.primaryCtaLink}}" class="lp-btn lp-btn-lg lp-dav-cta-btn" (click)="cta($event, data.primaryCtaLink)">{{data.primaryCtaText || 'مشاهده دوچرخه‌ها'}}</a>
              <a *ngIf="data.secondaryCtaText" [href]="data.secondaryCtaLink || '#benefits'" class="lp-btn lp-btn-lg lp-dav-cta-ghost" (click)="cta($event, data.secondaryCtaLink)">{{data.secondaryCtaText}}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
  `
})
export class DavoudLandingComponent implements OnDestroy {
  @Input() data: LandingContent = defaultLandingContent('davoudland');
  @Input() interactive = true;

  private scrollRaf = 0;
  private scrollTarget = 0; // px per ms
  private scrollVel = 0;    // px per ms
  private lastTs = 0;

  constructor(private router: Router) {}

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    if (!this.interactive) return;
    const edge = 150;
    const h = window.innerHeight || document.documentElement.clientHeight;
    const dist = h - e.clientY;
    if (dist >= 0 && dist < edge) {
      const t = 1 - dist / edge;
      const s = t * t * (3 - 2 * t); // smoothstep: starts and ends with zero slope
      this.scrollTarget = s * 0.7;  // up to ~700px/s only at the very bottom edge
      this.ensureScrolling();
    } else if (this.scrollTarget !== 0) {
      this.scrollTarget = 0;
      this.ensureScrolling();
    }
  }

  @HostListener('document:mouseleave')
  @HostListener('window:blur')
  onPointerLeft(): void {
    this.scrollTarget = 0;
    if (this.scrollVel !== 0) this.ensureScrolling();
  }

  ngOnDestroy(): void {
    if (this.scrollRaf) cancelAnimationFrame(this.scrollRaf);
    this.scrollRaf = 0;
    this.scrollVel = 0;
    this.scrollTarget = 0;
  }

  private ensureScrolling(): void {
    if (this.scrollRaf) return;
    if (this.scrollTarget === 0 && Math.abs(this.scrollVel) < 0.01) return;
    const step = (ts: number) => {
      if (!this.lastTs) this.lastTs = ts;
      // clamp dt tightly so a delayed frame never produces a velocity jump
      const dt = Math.min(20, Math.max(1, ts - this.lastTs));
      this.lastTs = ts;
      // frame-rate independent exponential easing => buttery acceleration/deceleration
      const k = 1 - Math.exp(-dt / 140);
      this.scrollVel += (this.scrollTarget - this.scrollVel) * k;
      if (this.scrollTarget === 0 && Math.abs(this.scrollVel) < 0.015) {
        this.scrollVel = 0;
        this.scrollRaf = 0;
        this.lastTs = 0;
        return;
      }
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const cur = window.scrollY;
      // cap per-frame step so a dropped frame never turns into a visible jump
      const stepPx = Math.min(12, this.scrollVel * dt);
      const next = Math.min(maxScroll, Math.max(0, cur + stepPx));
      if (next !== cur) {
        // 'instant' bypasses html { scroll-behavior: smooth } so each frame moves exactly once
        window.scrollTo({ top: next, left: window.scrollX, behavior: 'instant' as ScrollBehavior });
      }
      if (this.scrollTarget > 0 && next >= maxScroll - 0.5) {
        this.scrollVel = 0;
        this.scrollRaf = 0;
        this.lastTs = 0;
        return;
      }
      this.scrollRaf = requestAnimationFrame(step);
    };
    this.scrollRaf = requestAnimationFrame(step);
  }

  cta(ev: Event, url: string): void { handleLandingCta(ev, url, this.router, this.interactive); }
  stepNo(i: number): string {
    return String(i + 1).padStart(2, '0').replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[+d]);
  }
}
