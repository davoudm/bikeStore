import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LandingContent } from '../../../core/models';
import { defaultLandingContent } from '../../../core/landing.defaults';
import { BikeArtComponent } from '../bike-art.component';
import { TiltSceneDirective } from '../tilt-scene.directive';
import { handleLandingCta } from '../landing-cta.util';

@Component({
  selector: 'app-lp-minimal',
  standalone: true,
  imports: [CommonModule, BikeArtComponent, TiltSceneDirective],
  template: `
  <div class="lp-wrap lp-minimal" [style.--lp-primary]="data.primaryColor" [style.--lp-accent]="data.accentColor" [style.--lp-bg]="data.bgColor">
    <section class="lp-min-hero">
      <div class="lp-container">
        <div class="lp-min-hero-top">
          <p class="lp-badge" *ngIf="data.badge">{{data.badge}}</p>
          <h1>
            {{data.heroTitle}}
            <span class="lp-grad">{{data.heroHighlight}}</span><br/>
            {{data.heroAfter}}
          </h1>
        </div>

        <div class="lp-min-lead-row">
          <p class="lp-min-lead">{{data.heroSubtitle}}</p>
          <div class="lp-actions">
            <a [href]="data.primaryCtaLink" class="lp-btn lp-btn-primary lp-btn-lg" (click)="cta($event, data.primaryCtaLink)">{{data.primaryCtaText}}</a>
            <a *ngIf="data.secondaryCtaText" [href]="data.secondaryCtaLink" class="lp-btn lp-btn-outline lp-btn-lg" (click)="cta($event, data.secondaryCtaLink)">{{data.secondaryCtaText}}</a>
          </div>
        </div>

        <div class="lp-min-stage">
          <div class="lp-min-showcase" appTiltScene [tiltMax]="10">
            <div class="lp-min-orbit-badge" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <defs><path id="minCirclePath" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"/></defs>
                <text><textPath href="#minCirclePath">CLEAN AIR • HEALTHY LIFE • RIDE GREEN • </textPath></text>
              </svg>
            </div>

            <div class="lp-min-float-pill fp2" *ngIf="data.stats?.length && data.stats[2]">
              <b>{{data.stats[2].value}}</b><span>{{data.stats[2].label}}</span>
            </div>

            <div class="lp-min-img-frame">
              <img *ngIf="data.heroImageUrl && failedUrl !== data.heroImageUrl; else bikeFallback" class="lp-min-img" [src]="data.heroImageUrl" [alt]="data.heroTitle" (error)="failedUrl = data.heroImageUrl"/>
              <ng-template #bikeFallback>
                <div style="width:min(560px, 92%)"><app-bike-art></app-bike-art></div>
              </ng-template>
              <div class="lp-min-shadow"></div>
            </div>

            <div class="lp-min-float-pill fp1" *ngIf="data.stats?.length && data.stats[0]">
              <b>{{data.stats[0].value}}</b><span>{{data.stats[0].label}}</span>
            </div>
          </div>
        </div>

        <div class="lp-min-stats" *ngIf="data.stats?.length">
          <div class="lp-min-stat" *ngFor="let s of data.stats">
            <b>{{s.value}}</b>
            <span>{{s.label}}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="lp-section" id="benefits" *ngIf="data.features?.length">
      <div class="lp-container">
        <div class="lp-head">
          <h2 class="lp-title">{{data.featuresTitle}}</h2>
          <p class="lp-sub">{{data.featuresSubtitle}}</p>
        </div>

        <div class="lp-bento">
          <article *ngFor="let f of data.features; let i = index" class="lp-bento-card" [ngClass]="bentoClass(i)">
            <div>
              <div class="lp-icon-box">{{f.icon}}</div>
              <h3>{{f.title}}</h3>
              <p>{{f.text}}</p>
            </div>
            <span class="lp-bento-num">0{{i + 1}}</span>
          </article>
        </div>
      </div>
    </section>

    <section class="lp-section" *ngIf="data.impactItems?.length" style="padding-top:10px">
      <div class="lp-container lp-min-impact">
        <div>
          <p class="lp-badge" *ngIf="data.impactBadge">{{data.impactBadge}}</p>
          <h2 class="lp-title">{{data.impactTitle}}</h2>
          <p class="lp-sub">{{data.impactText}}</p>

          <ul class="lp-min-num-list">
            <li *ngFor="let item of data.impactItems; let i = index">
              <span class="n">0{{i + 1}}</span>
              <span class="ico">{{item.icon}}</span>
              <div>
                <h4>{{item.title}}</h4>
                <p>{{item.text}}</p>
              </div>
            </li>
          </ul>
        </div>

        <div class="lp-min-sculpt">
          <div class="lp-torus">
            <div class="lp-torus-ring t1"></div>
            <div class="lp-torus-ring t2"></div>
            <div class="lp-torus-ring t3"></div>
            <div class="lp-torus-core">&#127793;</div>
          </div>
        </div>
      </div>
    </section>

    <section class="lp-section" *ngIf="data.steps?.length" style="padding-top:16px">
      <div class="lp-container">
        <div class="lp-head">
          <h2 class="lp-title">{{data.stepsTitle}}</h2>
        </div>
        <div class="lp-min-steps">
          <div class="lp-min-step" *ngFor="let st of data.steps; let i = index">
            <div class="top">
              <span class="dot">{{st.icon}}</span>
              <span class="lbl">STEP 0{{i + 1}}</span>
            </div>
            <h3>{{st.title}}</h3>
            <p>{{st.text}}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="lp-min-cta-wrap">
      <div class="lp-container">
        <div class="lp-min-cta">
          <h2>{{data.ctaTitle}} <span>{{data.ctaHighlight}}</span></h2>
          <p>{{data.ctaText}}</p>
          <div class="lp-actions" style="justify-content:center">
            <a [href]="data.primaryCtaLink" class="lp-btn lp-btn-primary lp-btn-lg" (click)="cta($event, data.primaryCtaLink)">{{data.primaryCtaText}}</a>
          </div>
        </div>
      </div>
    </section>
  </div>
  `
})
export class MinimalLandingComponent {
  @Input() data: LandingContent = defaultLandingContent('minimal-3d');
  @Input() interactive = true;

  failedUrl = '';

  constructor(private router: Router) {}
  cta(ev: Event, url: string): void { handleLandingCta(ev, url, this.router, this.interactive); }

  bentoClass(i: number): string[] {
    const pattern = [
      ['sp4', 'hero-bento'],
      ['sp2', ''],
      ['sp3', 'accent-bento'],
      ['sp3', '']
    ];
    return pattern[i % pattern.length];
  }
}
