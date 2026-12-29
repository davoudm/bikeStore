import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LandingContent } from '../../../core/models';
import { defaultLandingContent } from '../../../core/landing.defaults';
import { BikeArtComponent } from '../bike-art.component';
import { TiltSceneDirective } from '../tilt-scene.directive';
import { handleLandingCta } from '../landing-cta.util';

@Component({
  selector: 'app-lp-eco',
  standalone: true,
  imports: [CommonModule, BikeArtComponent, TiltSceneDirective],
  template: `
  <div class="lp-wrap lp-eco" [style.--lp-primary]="data.primaryColor" [style.--lp-accent]="data.accentColor" [style.--lp-bg]="data.bgColor">
    <section class="lp-hero">
      <div class="lp-eco-bg">
        <span class="lp-eco-blob b1"></span>
        <span class="lp-eco-blob b2"></span>
        <span class="lp-eco-grid"></span>
      </div>

      <div class="lp-container lp-eco-hero-inner">
        <div>
          <p class="lp-badge" *ngIf="data.badge"><span class="lp-dot"></span>{{data.badge}}</p>
          <h1>
            {{data.heroTitle}}
            <span class="lp-grad">{{data.heroHighlight}}</span>
            {{data.heroAfter}}
          </h1>
          <p class="lp-lead">{{data.heroSubtitle}}</p>
          <div class="lp-actions">
            <a href="{{data.primaryCtaLink}}" class="lp-btn lp-btn-primary lp-btn-lg" (click)="cta($event, data.primaryCtaLink)">
              {{data.primaryCtaText || 'مشاهده محصولات'}}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            </a>
            <a *ngIf="data.secondaryCtaText" [href]="data.secondaryCtaLink || '#benefits'" class="lp-btn lp-btn-outline lp-btn-lg" (click)="cta($event, data.secondaryCtaLink)">{{data.secondaryCtaText}}</a>
          </div>

          <div class="lp-eco-stats" *ngIf="data.stats?.length">
            <div *ngFor="let s of data.stats">
              <strong class="lp-eco-stat-val">{{s.value}}</strong>
              <span class="lp-eco-stat-lbl">{{s.label}}</span>
            </div>
          </div>
        </div>

        <div class="lp-eco-scene-wrap">
          <div class="lp-eco-scene" appTiltScene [tiltMax]="14">
            <div class="lp-eco-glow"></div>
            <div class="lp-eco-orbital">
              <div class="lp-eco-ring ra"></div>
              <div class="lp-eco-ring rb"></div>
              <div class="lp-eco-ring rc"></div>

              <div class="lp-eco-planet">
                <div class="lp-eco-land l1"></div>
                <div class="lp-eco-land l2"></div>
                <div class="lp-eco-land l3"></div>
                <div class="lp-eco-cloud c1"></div>
                <div class="lp-eco-cloud c2"></div>
              </div>

              <div class="lp-eco-chip oc1"><span>O&#8322;</span></div>
              <div class="lp-eco-chip oc2"><span>CO&#8322;</span></div>
              <div class="lp-eco-chip oc3"><span>&#10084;</span></div>
            </div>

            <div class="lp-eco-bike-card">
              <app-bike-art></app-bike-art>
              <div class="lp-eco-bike-tag"><span class="lp-dot"></span>پاک، سالم، بدون آلایندگی</div>
            </div>

            <div class="lp-float-emoji f1">&#127811;</div>
            <div class="lp-float-emoji f2">&#127810;</div>
            <div class="lp-float-emoji f3">&#9729;&#65039;</div>
          </div>
        </div>
      </div>

      <div class="lp-container" style="text-align:center">
        <a class="lp-scroll-hint" href="#benefits" (click)="cta($event, '#benefits')">
          <span>بیشتر ببینید</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
        </a>
      </div>
    </section>

    <section class="lp-section" id="benefits" *ngIf="data.features?.length">
      <div class="lp-container">
        <div class="lp-head lp-center">
          <p class="lp-badge" *ngIf="data.badge"><span class="lp-dot"></span>{{data.badge}}</p>
          <h2 class="lp-title">{{data.featuresTitle}}</h2>
          <p class="lp-sub">{{data.featuresSubtitle}}</p>
        </div>
        <div class="lp-eco-grid-cards">
          <article class="lp-card lp-eco-fcard" *ngFor="let b of data.features">
            <div class="lp-icon-box">{{b.icon}}</div>
            <h3>{{b.title}}</h3>
            <p>{{b.text}}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="lp-section lp-eco-impact" *ngIf="data.impactItems?.length">
      <div class="lp-container lp-eco-impact-grid">
        <div class="lp-eco-impact-visual">
          <div class="lp-eco-sphere">
            <div class="lp-eco-sring s1"></div>
            <div class="lp-eco-sring s2"></div>
            <div class="lp-eco-sphere-core">
              <div class="ico">&#128690;</div>
              <div class="txt">هوای پاک</div>
            </div>
            <div class="lp-eco-ichips" *ngIf="data.stats?.length">
              <div class="lp-eco-ichip p1" *ngIf="data.stats[0]"><strong>{{data.stats[0].value}}</strong><span>{{data.stats[0].label}}</span></div>
              <div class="lp-eco-ichip p2" *ngIf="data.stats[1]"><strong>{{data.stats[1].value}}</strong><span>{{data.stats[1].label}}</span></div>
              <div class="lp-eco-ichip p3" *ngIf="data.stats[2]"><strong>{{data.stats[2].value}}</strong><span>{{data.stats[2].label}}</span></div>
            </div>
          </div>
        </div>

        <div>
          <p class="lp-badge" *ngIf="data.impactBadge"><span class="lp-dot"></span>{{data.impactBadge}}</p>
          <h2 class="lp-title">{{data.impactTitle}}</h2>
          <p class="lp-sub" style="margin-bottom:26px">{{data.impactText}}</p>
          <ul class="lp-ilist">
            <li *ngFor="let item of data.impactItems">
              <span class="lp-icon-box">{{item.icon}}</span>
              <div>
                <strong>{{item.title}}</strong>
                <p>{{item.text}}</p>
              </div>
            </li>
          </ul>
          <a href="{{data.primaryCtaLink}}" class="lp-btn lp-btn-primary" (click)="cta($event, data.primaryCtaLink)">{{data.primaryCtaText || 'شروع کن'}}</a>
        </div>
      </div>
    </section>

    <section class="lp-section" *ngIf="data.steps?.length">
      <div class="lp-container">
        <div class="lp-head lp-center">
          <h2 class="lp-title">{{data.stepsTitle}}</h2>
        </div>
        <div class="lp-eco-steps">
          <div class="lp-eco-scard" *ngFor="let st of data.steps; let i = index">
            <div class="lp-eco-step-top">
              <span class="lp-eco-step-n">0{{i + 1}}</span>
              <span class="lp-eco-step-i">{{st.icon}}</span>
            </div>
            <h3>{{st.title}}</h3>
            <p>{{st.text}}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="lp-eco-cta-wrap">
      <div class="lp-container">
        <div class="lp-eco-cta">
          <div>
            <h2>{{data.ctaTitle}} <span class="lp-grad">{{data.ctaHighlight}}</span></h2>
            <p>{{data.ctaText}}</p>
          </div>
          <div class="lp-actions">
            <a href="{{data.primaryCtaLink}}" class="lp-btn lp-btn-primary lp-btn-lg" (click)="cta($event, data.primaryCtaLink)">{{data.primaryCtaText || 'مشاهده محصولات'}}</a>
          </div>
        </div>
      </div>
    </section>
  </div>
  `
})
export class EcoLandingComponent {
  @Input() data: LandingContent = defaultLandingContent('eco-3d');
  @Input() interactive = true;

  constructor(private router: Router) {}
  cta(ev: Event, url: string): void { handleLandingCta(ev, url, this.router, this.interactive); }
}
