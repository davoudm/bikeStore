import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LandingContent } from '../../../core/models';
import { defaultLandingContent } from '../../../core/landing.defaults';
import { BikeArtComponent } from '../bike-art.component';
import { TiltSceneDirective } from '../tilt-scene.directive';
import { handleLandingCta } from '../landing-cta.util';

@Component({
  selector: 'app-lp-pulse',
  standalone: true,
  imports: [CommonModule, BikeArtComponent, TiltSceneDirective],
  template: `
  <div class="lp-wrap lp-pulse" [style.--lp-primary]="data.primaryColor" [style.--lp-accent]="data.accentColor" [style.--lp-bg]="data.bgColor">
    <section class="lp-pulse-hero">
      <div class="lp-container lp-pulse-hero-inner">
        <div>
          <p class="lp-badge" *ngIf="data.badge"><span class="lp-dot"></span>{{data.badge}}</p>
          <h1>
            {{data.heroTitle}}
            <span class="lp-grad">{{data.heroHighlight}}</span>
            {{data.heroAfter}}
          </h1>
          <p class="lp-lead">{{data.heroSubtitle}}</p>
          <div class="lp-actions">
            <a [href]="data.primaryCtaLink" class="lp-btn lp-btn-primary lp-btn-lg" (click)="cta($event, data.primaryCtaLink)">
              {{data.primaryCtaText || 'شروع حرکت'}}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            </a>
            <a *ngIf="data.secondaryCtaText" [href]="data.secondaryCtaLink" class="lp-btn lp-btn-outline lp-btn-lg" (click)="cta($event, data.secondaryCtaLink)">{{data.secondaryCtaText}}</a>
          </div>
        </div>

        <div class="lp-pulse-scene-wrap">
          <div class="lp-pulse-scene" appTiltScene [tiltMax]="15">
            <div class="lp-neon-ring r1"></div>
            <div class="lp-neon-ring r2"></div>
            <div class="lp-neon-ring r3"></div>

            <div class="lp-pulse-card">
              <svg class="lp-pulse-ecg" viewBox="0 0 320 42" preserveAspectRatio="none">
                <path d="M0 22 L55 22 L68 12 L80 34 L96 4 L112 36 L124 18 L136 22 L200 22 L212 12 L224 32 L238 8 L252 34 L264 22 L320 22"/>
              </svg>
              <div class="lp-pulse-bike-glow">
                <app-bike-art [dark]="true"></app-bike-art>
              </div>
              <div class="lp-pulse-card-foot">
                <span class="lp-live-pill"><i></i> انرژی زنده</span>
                <span>بدون سوخت • بدون آلودگی</span>
              </div>
            </div>

            <div class="lp-pulse-orb o1" *ngIf="data.stats?.length && data.stats[0]"><strong>{{data.stats[0].value}}</strong>{{data.stats[0].label}}</div>
            <div class="lp-pulse-orb o2" *ngIf="data.stats?.length && data.stats[1]"><strong>{{data.stats[1].value}}</strong>{{data.stats[1].label}}</div>
          </div>
        </div>
      </div>

      <div class="lp-container">
        <div class="lp-pulse-stats-bar" *ngIf="data.stats?.length">
          <div class="lp-pulse-stat" *ngFor="let s of data.stats">
            <b>{{s.value}}</b>
            <span>{{s.label}}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="lp-section" id="benefits" *ngIf="data.features?.length">
      <div class="lp-container">
        <div class="lp-head lp-center">
          <p class="lp-badge" *ngIf="data.badge"><span class="lp-dot"></span>{{data.badge}}</p>
          <h2 class="lp-title">{{data.featuresTitle}}</h2>
          <p class="lp-sub">{{data.featuresSubtitle}}</p>
        </div>
        <div class="lp-pulse-grid">
          <article class="lp-pulse-card-f" *ngFor="let b of data.features">
            <div class="lp-icon-box">{{b.icon}}</div>
            <h3>{{b.title}}</h3>
            <p>{{b.text}}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="lp-section" *ngIf="data.impactItems?.length" style="padding-top:10px">
      <div class="lp-container">
        <div class="lp-pulse-impact-box">
          <div>
            <p class="lp-badge" *ngIf="data.impactBadge"><span class="lp-dot"></span>{{data.impactBadge}}</p>
            <h2 class="lp-title">{{data.impactTitle}}</h2>
            <p class="lp-sub" style="color:#9cc3cc; margin-bottom:26px">{{data.impactText}}</p>
            <ul class="lp-ilist">
              <li *ngFor="let item of data.impactItems">
                <span class="lp-icon-box">{{item.icon}}</span>
                <div>
                  <strong>{{item.title}}</strong>
                  <p>{{item.text}}</p>
                </div>
              </li>
            </ul>
            <a [href]="data.primaryCtaLink" class="lp-btn lp-btn-primary" (click)="cta($event, data.primaryCtaLink)">{{data.primaryCtaText}}</a>
          </div>

          <div class="lp-radar">
            <div class="lp-radar-wave"></div>
            <div class="lp-radar-wave w2"></div>
            <div class="lp-radar-wave w3"></div>
            <div class="lp-radar-core">&#128151;</div>
          </div>
        </div>
      </div>
    </section>

    <section class="lp-section" *ngIf="data.steps?.length" style="padding-top:10px">
      <div class="lp-container">
        <div class="lp-head">
          <h2 class="lp-title">{{data.stepsTitle}}</h2>
        </div>
        <div class="lp-pulse-steps">
          <div class="lp-pulse-step" *ngFor="let st of data.steps; let i = index">
            <div class="num"><span>0{{i + 1}}</span><span style="font-size:26px">{{st.icon}}</span></div>
            <h3>{{st.title}}</h3>
            <p>{{st.text}}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="lp-pulse-cta-wrap">
      <div class="lp-container">
        <div class="lp-pulse-cta">
          <h2>{{data.ctaTitle}} <span class="lp-grad">{{data.ctaHighlight}}</span></h2>
          <p>{{data.ctaText}}</p>
          <div class="lp-actions" style="justify-content:center">
            <a [href]="data.primaryCtaLink" class="lp-btn lp-btn-primary lp-btn-lg" (click)="cta($event, data.primaryCtaLink)">{{data.primaryCtaText}}</a>
            <a *ngIf="data.secondaryCtaText" [href]="data.secondaryCtaLink" class="lp-btn lp-btn-outline lp-btn-lg" (click)="cta($event, data.secondaryCtaLink)">{{data.secondaryCtaText}}</a>
          </div>
        </div>
      </div>
    </section>
  </div>
  `
})
export class PulseLandingComponent {
  @Input() data: LandingContent = defaultLandingContent('pulse-3d');
  @Input() interactive = true;

  constructor(private router: Router) {}
  cta(ev: Event, url: string): void { handleLandingCta(ev, url, this.router, this.interactive); }
}
