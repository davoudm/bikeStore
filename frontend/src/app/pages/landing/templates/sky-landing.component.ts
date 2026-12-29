import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LandingContent } from '../../../core/models';
import { defaultLandingContent } from '../../../core/landing.defaults';
import { BikeArtComponent } from '../bike-art.component';
import { TiltSceneDirective } from '../tilt-scene.directive';
import { handleLandingCta } from '../landing-cta.util';

interface BldSpec {
  x: number; y: number; w: number; d: number; h: number;
  top: string; front: string; side: string; icon?: string;
}

@Component({
  selector: 'app-lp-sky',
  standalone: true,
  imports: [CommonModule, BikeArtComponent, TiltSceneDirective],
  template: `
  <div class="lp-wrap lp-sky" [style.--lp-primary]="data.primaryColor" [style.--lp-accent]="data.accentColor" [style.--lp-bg]="data.bgColor">
    <section class="lp-sky-hero">
      <div class="lp-sky-cloud sc1"></div>
      <div class="lp-sky-cloud sc2"></div>

      <div class="lp-container lp-sky-hero-inner">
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
              {{data.primaryCtaText || 'مشاهده محصولات'}}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            </a>
            <a *ngIf="data.secondaryCtaText" [href]="data.secondaryCtaLink" class="lp-btn lp-btn-outline lp-btn-lg" (click)="cta($event, data.secondaryCtaLink)">{{data.secondaryCtaText}}</a>
          </div>
        </div>

        <div class="lp-iso-wrap">
          <div class="lp-iso-scene" appTiltScene [tiltMax]="12">
            <div class="lp-iso-city">
              <div class="lp-iso-plate"></div>

              <div class="lp-bld" *ngFor="let b of buildings"
                   [style.left.px]="b.x" [style.top.px]="b.y" [style.width.px]="b.w" [style.height.px]="b.d"
                   [style.--bh]="b.h + 'px'" [style.--bt]="b.top" [style.--bf]="b.front" [style.--bs]="b.side">
                <div class="f-top">{{b.icon || ''}}</div>
                <div class="f-front"></div>
                <div class="f-back"></div>
                <div class="f-left"></div>
                <div class="f-right"></div>
              </div>

              <div class="lp-iso-tree" style="left:24px;top:22px"><div class="trunk"></div><div class="crown"></div></div>
              <div class="lp-iso-tree" style="left:64px;top:28px"><div class="trunk"></div><div class="crown"></div></div>
              <div class="lp-iso-tree" style="left:26px;top:190px"><div class="trunk"></div><div class="crown"></div></div>
              <div class="lp-iso-tree" style="left:232px;top:225px"><div class="trunk"></div><div class="crown"></div></div>
              <div class="lp-iso-tree" style="left:268px;top:175px"><div class="trunk"></div><div class="crown"></div></div>
            </div>

            <div class="lp-iso-bike-float">
              <app-bike-art></app-bike-art>
              <div class="lp-iso-bike-float-tag">{{data.impactTitle || 'شهر تمیز، هوای پاک'}}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="lp-container">
        <div class="lp-sky-stats" *ngIf="data.stats?.length">
          <div class="lp-sky-stat" *ngFor="let s of data.stats">
            <span class="bar"></span>
            <div>
              <b>{{s.value}}</b>
              <span>{{s.label}}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="lp-section lp-sky-features-sec" id="benefits" *ngIf="data.features?.length">
      <div class="lp-container">
        <div class="lp-head lp-center">
          <p class="lp-badge" *ngIf="data.badge"><span class="lp-dot"></span>{{data.badge}}</p>
          <h2 class="lp-title">{{data.featuresTitle}}</h2>
          <p class="lp-sub">{{data.featuresSubtitle}}</p>
        </div>
        <div class="lp-sky-cards">
          <article class="lp-sky-fcard" *ngFor="let b of data.features">
            <div class="lp-icon-box">{{b.icon}}</div>
            <h3>{{b.title}}</h3>
            <p>{{b.text}}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="lp-section" *ngIf="data.impactItems?.length">
      <div class="lp-container lp-sky-impact-grid">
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
          <a [href]="data.primaryCtaLink" class="lp-btn lp-btn-primary" (click)="cta($event, data.primaryCtaLink)">{{data.primaryCtaText}}</a>
        </div>

        <div class="lp-sky-ball-wrap">
          <div class="lp-sky-ball">
            <div class="lp-sky-orbit o1"></div>
            <div class="lp-sky-orbit o2"></div>
            <div class="lp-sky-ball-core">&#9728;&#65039;</div>
          </div>
        </div>
      </div>
    </section>

    <section class="lp-section" *ngIf="data.steps?.length" style="background:color-mix(in srgb, var(--lp-bg) 40%, #fff); padding-top:56px">
      <div class="lp-container">
        <div class="lp-head lp-center">
          <h2 class="lp-title">{{data.stepsTitle}}</h2>
        </div>
        <div class="lp-sky-steps">
          <div class="lp-sky-step" *ngFor="let st of data.steps; let i = index">
            <span class="sn">0{{i + 1}}</span>
            <span class="si">{{st.icon}}</span>
            <h3>{{st.title}}</h3>
            <p>{{st.text}}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="lp-sky-cta-wrap">
      <div class="lp-container">
        <div class="lp-sky-cta">
          <div>
            <h2>{{data.ctaTitle}} <span>{{data.ctaHighlight}}</span></h2>
            <p>{{data.ctaText}}</p>
          </div>
          <a [href]="data.primaryCtaLink" class="lp-btn lp-btn-primary lp-btn-lg" (click)="cta($event, data.primaryCtaLink)">{{data.primaryCtaText}}</a>
        </div>
      </div>
    </section>
  </div>
  `
})
export class SkyLandingComponent {
  @Input() data: LandingContent = defaultLandingContent('sky-3d');
  @Input() interactive = true;

  buildings: BldSpec[] = [
    { x: 40, y: 44, w: 46, d: 46, h: 88, top: '#f0f9ff', front: '#bae6fd', side: '#7dd3fc', icon: '🏢' },
    { x: 104, y: 30, w: 38, d: 38, h: 62, top: '#e0f2fe', front: '#a5dcf8', side: '#67c3ec' },
    { x: 196, y: 38, w: 48, d: 48, h: 104, top: '#ffffff', front: '#dbeafe', side: '#93c5fd', icon: '🏙️' },
    { x: 42, y: 128, w: 36, d: 36, h: 50, top: '#ecfdf5', front: '#99f6e4', side: '#5eead4' },
    { x: 232, y: 112, w: 42, d: 42, h: 72, top: '#f0f9ff', front: '#c7e6fb', side: '#8ed2f7' },
    { x: 108, y: 196, w: 36, d: 36, h: 44, top: '#ffffff', front: '#e0f2fe', side: '#b5e3fb' }
  ];

  constructor(private router: Router) {}
  cta(ev: Event, url: string): void { handleLandingCta(ev, url, this.router, this.interactive); }
}
