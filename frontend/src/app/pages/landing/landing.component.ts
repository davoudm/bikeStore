import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/api.service';
import { LandingContent } from '../../core/models';
import { defaultLandingContent, ensureLandingContent } from '../../core/landing.defaults';
import { EcoLandingComponent } from './templates/eco-landing.component';
import { PulseLandingComponent } from './templates/pulse-landing.component';
import { SkyLandingComponent } from './templates/sky-landing.component';
import { MinimalLandingComponent } from './templates/minimal-landing.component';
import { DavoudLandingComponent } from './templates/davoud-landing.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, EcoLandingComponent, PulseLandingComponent, SkyLandingComponent, MinimalLandingComponent, DavoudLandingComponent],
  template: `
  <div class="lp-page">
    <ng-container *ngIf="!loading; else skeletonTpl">
      <app-lp-eco *ngIf="templateKey === 'eco-3d'" [data]="content"></app-lp-eco>
      <app-lp-pulse *ngIf="templateKey === 'pulse-3d'" [data]="content"></app-lp-pulse>
      <app-lp-sky *ngIf="templateKey === 'sky-3d'" [data]="content"></app-lp-sky>
      <app-lp-minimal *ngIf="templateKey === 'minimal-3d'" [data]="content"></app-lp-minimal>
      <app-lp-davoud *ngIf="templateKey === 'davoudland'" [data]="content"></app-lp-davoud>
      <!-- fallback for unknown template key -->
      <app-lp-eco *ngIf="!isKnownTemplate" [data]="content"></app-lp-eco>
    </ng-container>

    <ng-template #skeletonTpl>
      <div class="container" style="padding:60px 0">
        <div class="skeleton" style="height:26px;width:220px;margin-bottom:24px"></div>
        <div class="skeleton" style="height:64px;width:80%;margin-bottom:18px"></div>
        <div class="skeleton" style="height:24px;width:60%;margin-bottom:36px"></div>
        <div class="grid grid-3">
          <div class="skeleton" style="height:220px;border-radius:24px"></div>
          <div class="skeleton" style="height:220px;border-radius:24px"></div>
          <div class="skeleton" style="height:220px;border-radius:24px"></div>
        </div>
      </div>
    </ng-template>
  </div>
  `
})
export class LandingComponent implements OnInit {
  loading = true;
  templateKey = 'eco-3d';
  content: LandingContent = defaultLandingContent('eco-3d');

  constructor(private api: ApiService) {}

  get isKnownTemplate(): boolean {
    return ['eco-3d', 'pulse-3d', 'sky-3d', 'minimal-3d', 'davoudland'].includes(this.templateKey);
  }

  ngOnInit(): void {
    this.api.getLanding().subscribe({
      next: res => {
        this.templateKey = res?.template || 'eco-3d';
        this.content = ensureLandingContent(this.templateKey, res?.content);
        this.loading = false;
      },
      error: () => {
        this.templateKey = 'eco-3d';
        this.content = defaultLandingContent('eco-3d');
        this.loading = false;
      }
    });
  }
}
