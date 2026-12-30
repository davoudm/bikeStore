import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { ToastService } from '../../core/toast.service';
import { LandingContent, LandingFeatureItem } from '../../core/models';
import {
  LANDING_EMOJIS, LANDING_PALETTES, LANDING_PRESET_IMAGES, LANDING_TEMPLATE_META,
  LandingTemplateMeta, defaultLandingContent, ensureLandingContent
} from '../../core/landing.defaults';
import { EcoLandingComponent } from '../landing/templates/eco-landing.component';
import { PulseLandingComponent } from '../landing/templates/pulse-landing.component';
import { SkyLandingComponent } from '../landing/templates/sky-landing.component';
import { MinimalLandingComponent } from '../landing/templates/minimal-landing.component';
import { DavoudLandingComponent } from '../landing/templates/davoud-landing.component';

type EditorTab = 'hero' | 'design' | 'features' | 'impact' | 'steps';
type FeatureListKey = 'features' | 'impactItems' | 'steps';
type DeviceMode = 'desktop' | 'tablet' | 'mobile';

@Component({
  selector: 'app-admin-landing',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterLink,
    EcoLandingComponent, PulseLandingComponent, SkyLandingComponent, MinimalLandingComponent, DavoudLandingComponent
  ],
  template: `
  <div class="page-head">
    <div>
      <h1>مدیریت لندینگ سایت</h1>
      <p class="muted sub-line">صفحه «سلامتی و هوای پاک» — الگو و محتوای نمایشی برای بازدیدکنندگان را انتخاب و ویرایش کنید.</p>
    </div>
    <div class="head-btns">
      <a routerLink="/landing" target="_blank" class="btn btn-light btn-sm">مشاهده صفحه در سایت ↗</a>
      <button class="btn btn-outline btn-sm" (click)="save(false)" [disabled]="saving">ذخیره تغییرات</button>
      <button class="btn btn-primary btn-sm" (click)="save(true)" [disabled]="saving">{{saving ? 'در حال ذخیره...' : 'ذخیره و فعال‌سازی'}}</button>
    </div>
  </div>

  <div class="alert alert-info intro-box">
    <strong>قالب فعلی روی سایت:</strong> «{{metaName(serverActive)}}» —
    هر قالب تنظیمات و متون مستقل خودش را دارد. می‌توانید چند قالب را ویرایش کنید و پیش‌نویس هر کدام را جدا ذخیره کنید؛ تا وقتی «ذخیره و فعال‌سازی» نزنید، کاربران قالب قبلی را می‌بینند.
  </div>

  <div class="skeleton" *ngIf="loading" style="height:420px;border-radius:18px"></div>

  <ng-container *ngIf="!loading">
    <!-- Template gallery -->
    <section class="card card-pad sec-block">
      <div class="sec-head">
        <h2>۱. انتخاب الگوی لندینگ</h2>
        <span class="muted hint">روی هر کارت بزنید تا ویرایش و پیش‌نمایش آن باز شود</span>
      </div>
      <div class="tpl-grid">
        <div class="tpl-card" *ngFor="let m of meta"
             [class.selected]="selectedKey === m.key"
             (click)="selectTemplate(m.key)">
          <div class="thumb" [ngClass]="'th-' + m.key" [style.--tp]="drafts[m.key].primaryColor || m.swatchPrimary" [style.--ta]="drafts[m.key].accentColor || m.swatchAccent" [style.--tb]="drafts[m.key].bgColor || m.swatchBg">
            <div class="th-badges">
              <span class="badge badge-success" *ngIf="serverActive === m.key">فعال روی سایت</span>
              <span class="badge badge-warning" *ngIf="isDirty(m.key)">ذخیره‌نشده</span>
            </div>
            <!-- decorative mini mockups -->
            <ng-container *ngIf="m.key === 'eco-3d'">
              <div class="mk-ring"></div><div class="mk-planet"></div>
              <div class="mk-card bike-ico">🚲</div>
            </ng-container>
            <ng-container *ngIf="m.key === 'pulse-3d'">
              <div class="mk-neon n1"></div><div class="mk-neon n2"></div>
              <svg class="mk-ecg" viewBox="0 0 200 30" preserveAspectRatio="none"><polyline points="0,18 50,18 62,8 74,24 88,4 102,26 114,14 124,18 200,18" fill="none" stroke="#2dd4bf" stroke-width="2"/></svg>
            </ng-container>
            <ng-container *ngIf="m.key === 'sky-3d'">
              <div class="mk-sun"></div><div class="mk-cloud"></div>
              <div class="mk-bld b1"></div><div class="mk-bld b2"></div><div class="mk-bld b3"></div>
              <div class="mk-ground"></div>
            </ng-container>
            <ng-container *ngIf="m.key === 'minimal-3d'">
              <div class="mk-serif">Aa</div>
              <div class="mk-lines"><i></i><i></i></div>
              <div class="mk-pill">🚴</div>
            </ng-container>
            <ng-container *ngIf="m.key === 'davoudland'">
              <div class="mk-sun"></div>
              <svg class="mk-wind" viewBox="0 0 150 60" preserveAspectRatio="none">
                <path d="M148 38 C100 24 60 22 4 36" fill="none" stroke="var(--tp)" stroke-width="5" stroke-linecap="round" opacity=".7"/>
                <path d="M142 48 C96 40 50 40 10 50" fill="none" stroke="var(--ta)" stroke-width="3" stroke-linecap="round" opacity=".6"/>
              </svg>
              <div class="mk-rider">🚴‍♂️</div>
              <div class="mk-road"></div>
            </ng-container>
          </div>
          <div class="tpl-body">
            <div class="tpl-title-row">
              <h3>{{m.name}}</h3>
              <span class="tpl-check" *ngIf="selectedKey === m.key">✓</span>
            </div>
            <span class="badge badge-info mb-6">{{m.badgeText}}</span>
            <p class="muted">{{m.description}}</p>
            <div class="swatches">
              <span [style.background]="drafts[m.key].primaryColor" title="رنگ اصلی"></span>
              <span [style.background]="drafts[m.key].accentColor" title="رنگ مکمل"></span>
              <span [style.background]="drafts[m.key].bgColor" title="رنگ پس‌زمینه"></span>
              <em class="muted">{{selectedKey === m.key ? 'در حال ویرایش ✓' : 'کلیک برای ویرایش'}}</em>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Live Preview -->
    <section class="card pv-card sec-block" [class.pv-full]="previewFullscreen">
      <div class="pv-head">
        <div class="pv-title">
          <h2>۲. پیش‌نمایش زنده</h2>
          <span class="badge badge-primary">{{selectedMeta.name}}</span>
          <span class="badge badge-success" *ngIf="serverActive === selectedKey">در حال نمایش برای کاربران</span>
          <span class="badge badge-warning" *ngIf="serverActive !== selectedKey">پیش‌نمایش (هنوز برای کاربران فعال نیست)</span>
          <span class="badge badge-warning" *ngIf="isDirty(selectedKey)">تغییرات اعمال‌شده در پیش‌نمایش</span>
        </div>
        <div class="pv-tools">
          <div class="seg">
            <button [class.on]="previewMode==='desktop'" (click)="previewMode='desktop'">دسکتاپ</button>
            <button [class.on]="previewMode==='tablet'" (click)="previewMode='tablet'">تبلت</button>
            <button [class.on]="previewMode==='mobile'" (click)="previewMode='mobile'">موبایل</button>
          </div>
          <button class="btn btn-light btn-sm" (click)="previewFullscreen = !previewFullscreen">{{previewFullscreen ? 'بستن تمام‌صفحه ✕' : 'تمام‌صفحه ⤢'}}</button>
        </div>
      </div>
      <div class="pv-viewport" [class.pv-viewport-full]="previewFullscreen">
        <div class="pv-frame" [class.pv-tablet]="previewMode==='tablet'" [class.pv-mobile]="previewMode==='mobile'">
          <app-lp-eco *ngIf="selectedKey==='eco-3d'" [data]="draft" [interactive]="false"></app-lp-eco>
          <app-lp-pulse *ngIf="selectedKey==='pulse-3d'" [data]="draft" [interactive]="false"></app-lp-pulse>
          <app-lp-sky *ngIf="selectedKey==='sky-3d'" [data]="draft" [interactive]="false"></app-lp-sky>
          <app-lp-minimal *ngIf="selectedKey==='minimal-3d'" [data]="draft" [interactive]="false"></app-lp-minimal>
          <app-lp-davoud *ngIf="selectedKey==='davoudland'" [data]="draft" [interactive]="false"></app-lp-davoud>
        </div>
      </div>
      <div class="pv-foot muted">در پیش‌نمایش، دکمه‌ها غیرفعال هستند تا هنگام ویرایش از پنل خارج نشوید. برای مشاهده صفحه واقعی از دکمه «مشاهده صفحه در سایت» استفاده کنید.</div>
    </section>

    <!-- Content Editor -->
    <section class="card card-pad editor-card">
      <div class="ed-top">
        <div>
          <h2>۳. ویرایش محتوای قالب «{{selectedMeta.name}}»</h2>
          <p class="muted hint" style="margin:4px 0 0">تمام تغییرات بلافاصله در پیش‌نمایش بالا دیده می‌شوند.</p>
        </div>
        <div class="ed-actions-inline">
          <button class="btn btn-light btn-sm" (click)="resetDefault()">بازگردانی پیش‌فرض</button>
          <button class="btn btn-light btn-sm" *ngIf="isDirty(selectedKey)" (click)="revertDraft()">انصراف از تغییرات</button>
        </div>
      </div>

      <div class="tabs">
        <button *ngFor="let t of tabs" [class.active]="activeTab === t.key" (click)="activeTab = t.key; emojiTarget = null">{{t.label}}</button>
      </div>

      <div class="ed-body" (input)="refreshDirty()" (change)="refreshDirty()">

        <!-- TAB: HERO -->
        <div *ngIf="activeTab === 'hero'">
          <div class="form-group">
            <label>متن بج (Badge) بالای عنوان</label>
            <input [(ngModel)]="draft.badge" maxlength="120" placeholder="مثلاً: حرکت سبز برای آینده بهتر">
          </div>
          <div class="form-grid form-grid-3">
            <div class="form-group">
              <label>عنوان اصلی — بخش اول</label>
              <input [(ngModel)]="draft.heroTitle" placeholder="با هر رکاب،">
            </div>
            <div class="form-group">
              <label>عنوان رنگی / برجسته</label>
              <input [(ngModel)]="draft.heroHighlight" class="hl-input" placeholder="سلامتی خودت">
            </div>
            <div class="form-group">
              <label>عنوان اصلی — ادامه</label>
              <input [(ngModel)]="draft.heroAfter" placeholder="و هوای شهر را نجات بده">
            </div>
          </div>
          <div class="form-group">
            <label>متن زیرعنوان (توضیح کوتاه معرفی)</label>
            <textarea rows="3" [(ngModel)]="draft.heroSubtitle"></textarea>
          </div>

          <div class="divider"></div>
          <h3 class="sub-h">دکمه‌های فراخوان (CTA)</h3>
          <div class="form-grid">
            <div class="form-group">
              <label>متن دکمه اصلی</label>
              <input [(ngModel)]="draft.primaryCtaText">
            </div>
            <div class="form-group">
              <label>لینک دکمه اصلی</label>
              <input [(ngModel)]="draft.primaryCtaLink" dir="ltr" placeholder="/products">
              <div class="link-chips">
                <button type="button" (click)="draft.primaryCtaLink='/products'; refreshDirty()">/products</button>
                <button type="button" (click)="draft.primaryCtaLink='/'; refreshDirty()">صفحه اصلی</button>
                <button type="button" (click)="draft.primaryCtaLink='#benefits'; refreshDirty()">#benefits</button>
              </div>
            </div>
            <div class="form-group">
              <label>متن دکمه دوم (اختیاری — خالی بگذارید تا حذف شود)</label>
              <input [(ngModel)]="draft.secondaryCtaText">
            </div>
            <div class="form-group">
              <label>لینک دکمه دوم</label>
              <input [(ngModel)]="draft.secondaryCtaLink" dir="ltr" placeholder="#benefits">
            </div>
          </div>
          <p class="input-hint">نکته: لینک‌های داخلی با «/» شروع می‌شوند (مثل <code dir="ltr">/products</code>) و لینک اسکرول به بخش مزایا <code dir="ltr">#benefits</code> است.</p>
        </div>

        <!-- TAB: DESIGN -->
        <div *ngIf="activeTab === 'design'">
          <h3 class="sub-h" style="margin-top:0">پالت رنگی قالب</h3>
          <div class="palette-row">
            <button type="button" class="pal-chip" *ngFor="let p of palettes" (click)="applyPalette(p)" [title]="p.name">
              <span class="pal-dots">
                <i [style.background]="p.primary"></i><i [style.background]="p.accent"></i><i [style.background]="p.bg" style="border:1px solid #ccc"></i>
              </span>
              {{p.name}}
            </button>
          </div>

          <div class="form-grid form-grid-3" style="margin-top:18px">
            <div class="form-group">
              <label>رنگ اصلی (دکمه‌ها و تاکیدها)</label>
              <div class="color-row">
                <input type="color" class="color-well" [ngModel]="hex6(draft.primaryColor)" (ngModelChange)="draft.primaryColor = $event; refreshDirty()">
                <input [(ngModel)]="draft.primaryColor" dir="ltr" class="hex-in" placeholder="#10b981">
              </div>
            </div>
            <div class="form-group">
              <label>رنگ مکمل (گرادیان و نورها)</label>
              <div class="color-row">
                <input type="color" class="color-well" [ngModel]="hex6(draft.accentColor)" (ngModelChange)="draft.accentColor = $event; refreshDirty()">
                <input [(ngModel)]="draft.accentColor" dir="ltr" class="hex-in" placeholder="#38bdf8">
              </div>
            </div>
            <div class="form-group">
              <label>رنگ پس‌زمینه هیرو</label>
              <div class="color-row">
                <input type="color" class="color-well" [ngModel]="hex6(draft.bgColor)" (ngModelChange)="draft.bgColor = $event; refreshDirty()">
                <input [(ngModel)]="draft.bgColor" dir="ltr" class="hex-in" placeholder="#f3fbf8">
              </div>
            </div>
          </div>
          <p class="input-hint">برای قالب‌های روشن بهتر است رنگ پس‌زمینه روشن و در قالب تیره («ضربان سلامت») رنگ پس‌زمینه تیره انتخاب کنید. کد رنگ باید فرمت HEX مثل <span dir="ltr">#10b981</span> داشته باشد.</p>

          <div class="divider"></div>
          <h3 class="sub-h">تصویر شاخص (مخصوص قالب «مینیمال لوکس»)</h3>
          <div class="img-pick-grid">
            <button type="button" class="img-pick" *ngFor="let im of presetImages" [class.picked]="draft.heroImageUrl === im.url" (click)="draft.heroImageUrl = im.url; refreshDirty()">
              <img [src]="im.url" [alt]="im.label">
              <span>{{im.label}}</span>
            </button>
          </div>
          <div class="form-group" style="margin-top:14px">
            <label>آدرس تصویر دلخواه (URL)</label>
            <input [(ngModel)]="draft.heroImageUrl" dir="ltr" placeholder="/assets/images/hero-bike.svg">
          </div>
          <p class="input-hint">در قالب‌های «طبیعت سه‌بعدی»، «ضربان سلامت»، «آسمان پاک» و «لندینگ داوود» تصویر و صحنه به‌صورت گرافیک و انیمیشن سه‌بعدی اختصاصی هر قالب رسم می‌شود؛ تصویر انتخابی شما در قالب «مینیمال لوکس» به صورت معلق سه‌بعدی نمایش داده می‌شود.</p>
        </div>

        <!-- TAB: FEATURES -->
        <div *ngIf="activeTab === 'features'">
          <div class="form-group">
            <label>عنوان بخش مزایا</label>
            <input [(ngModel)]="draft.featuresTitle">
          </div>
          <div class="form-group">
            <label>زیرعنوان بخش مزایا</label>
            <input [(ngModel)]="draft.featuresSubtitle">
          </div>
          <div class="divider"></div>
          <div class="list-head">
            <h3 class="sub-h" style="margin:0">کارت‌های مزایا ({{draft.features.length}} مورد)</h3>
            <button type="button" class="btn btn-outline btn-sm" (click)="addFeatureItem('features')">+ افزودن مزیت</button>
          </div>

          <div class="item-card" *ngFor="let f of draft.features; let i = index">
            <div class="item-head">
              <strong>مزیت {{i + 1}}</strong>
              <div class="item-tools">
                <button type="button" class="mini-btn" (click)="moveItem(draft.features, i, -1)" [disabled]="i === 0" title="بالا">↑</button>
                <button type="button" class="mini-btn" (click)="moveItem(draft.features, i, 1)" [disabled]="i === draft.features.length - 1" title="پایین">↓</button>
                <button type="button" class="mini-btn del" (click)="removeFeatureItem('features', i)" title="حذف">حذف</button>
              </div>
            </div>
            <div class="icon-title-row">
              <div class="icon-field">
                <label>آیکون</label>
                <div class="icon-input-wrap">
                  <button type="button" class="icon-preview" (click)="toggleEmoji('f-' + i)" title="انتخاب ایموجی">{{f.icon}}</button>
                  <input [(ngModel)]="f.icon" maxlength="8">
                </div>
              </div>
              <div class="grow">
                <label>عنوان</label>
                <input [(ngModel)]="f.title">
              </div>
            </div>
            <div class="emoji-panel" *ngIf="emojiTarget === 'f-' + i">
              <button type="button" *ngFor="let e of emojis" (click)="pickEmoji(f, e)">{{e}}</button>
            </div>
            <div class="form-group" style="margin-top:10px;margin-bottom:0">
              <label>توضیح متن</label>
              <textarea rows="2" [(ngModel)]="f.text"></textarea>
            </div>
          </div>
        </div>

        <!-- TAB: IMPACT -->
        <div *ngIf="activeTab === 'impact'">
          <h3 class="sub-h" style="margin-top:0">اعداد و آمار کلیدی</h3>
          <div class="stats-edit-row" *ngFor="let s of draft.stats; let i = index">
            <input class="stat-val" [(ngModel)]="s.value" placeholder="۳۰ دقیقه" title="عدد">
            <input class="grow" [(ngModel)]="s.label" placeholder="توضیح آمار" title="عنوان">
            <button type="button" class="mini-btn del" (click)="removeStat(i)">حذف</button>
          </div>
          <button type="button" class="btn btn-light btn-sm" (click)="addStat()" style="margin-bottom:8px">+ افزودن آمار</button>
          <p class="input-hint" style="margin-bottom:20px">حداکثر ۱۲ آمار. در هر قالب به شکل بصری متفاوتی نمایش داده می‌شوند.</p>

          <div class="divider"></div>
          <h3 class="sub-h">بخش «اثر و تأثیر» (بدن سالم و هوای پاک)</h3>
          <div class="form-group">
            <label>متن بج کوچک این بخش</label>
            <input [(ngModel)]="draft.impactBadge">
          </div>
          <div class="form-group">
            <label>عنوان بخش</label>
            <input [(ngModel)]="draft.impactTitle">
          </div>
          <div class="form-group">
            <label>متن توضیحی</label>
            <textarea rows="3" [(ngModel)]="draft.impactText"></textarea>
          </div>

          <div class="list-head">
            <h4 class="sub-h" style="margin:0">زیرموردها ({{draft.impactItems.length}} مورد)</h4>
            <button type="button" class="btn btn-outline btn-sm" (click)="addFeatureItem('impactItems')">+ افزودن مورد</button>
          </div>
          <div class="item-card" *ngFor="let it of draft.impactItems; let i = index">
            <div class="icon-title-row" style="margin-top:0">
              <div class="icon-field">
                <div class="icon-input-wrap">
                  <button type="button" class="icon-preview" (click)="toggleEmoji('im-' + i)">{{it.icon}}</button>
                  <input [(ngModel)]="it.icon" maxlength="8">
                </div>
              </div>
              <div class="grow">
                <input [(ngModel)]="it.title" placeholder="عنوان">
              </div>
              <button type="button" class="mini-btn del" (click)="removeFeatureItem('impactItems', i)">حذف</button>
            </div>
            <div class="emoji-panel" *ngIf="emojiTarget === 'im-' + i">
              <button type="button" *ngFor="let e of emojis" (click)="pickEmoji(it, e)">{{e}}</button>
            </div>
            <textarea rows="2" [(ngModel)]="it.text" placeholder="توضیح کوتاه" style="margin-top:10px"></textarea>
          </div>
        </div>

        <!-- TAB: STEPS -->
        <div *ngIf="activeTab === 'steps'">
          <div class="form-group">
            <label>عنوان بخش قدم‌ها</label>
            <input [(ngModel)]="draft.stepsTitle">
          </div>
          <div class="list-head">
            <h4 class="sub-h" style="margin:0">قدم‌ها ({{draft.steps.length}} مورد)</h4>
            <button type="button" class="btn btn-outline btn-sm" (click)="addFeatureItem('steps')">+ افزودن قدم</button>
          </div>
          <div class="item-card" *ngFor="let st of draft.steps; let i = index">
            <div class="icon-title-row" style="margin-top:0">
              <div class="icon-field">
                <div class="icon-input-wrap">
                  <button type="button" class="icon-preview" (click)="toggleEmoji('st-' + i)">{{st.icon}}</button>
                  <input [(ngModel)]="st.icon" maxlength="8">
                </div>
              </div>
              <div class="grow">
                <input [(ngModel)]="st.title" placeholder="عنوان قدم">
              </div>
              <button type="button" class="mini-btn del" (click)="removeFeatureItem('steps', i)">حذف</button>
            </div>
            <div class="emoji-panel" *ngIf="emojiTarget === 'st-' + i">
              <button type="button" *ngFor="let e of emojis" (click)="pickEmoji(st, e)">{{e}}</button>
            </div>
            <textarea rows="2" [(ngModel)]="st.text" placeholder="توضیح قدم" style="margin-top:10px"></textarea>
          </div>

          <div class="divider"></div>
          <h3 class="sub-h">بخش پایانی دعوت به اقدام (CTA)</h3>
          <div class="form-grid form-grid-2">
            <div class="form-group">
              <label>عنوان دعوت — بخش اول</label>
              <input [(ngModel)]="draft.ctaTitle">
            </div>
            <div class="form-group">
              <label>عنوان دعوت — بخش رنگی</label>
              <input [(ngModel)]="draft.ctaHighlight">
            </div>
          </div>
          <div class="form-group">
            <label>متن توضیح دعوت پایانی</label>
            <textarea rows="2" [(ngModel)]="draft.ctaText"></textarea>
          </div>
          <p class="input-hint">متن دکمه این بخش از «متن دکمه اصلی» در تب «بخش هیرو» استفاده می‌شود.</p>
        </div>
      </div>

      <div class="bottom-bar">
        <div class="dirty-note" *ngIf="isDirty(selectedKey)">
          ● شما تغییرات ذخیره‌نشده در این قالب دارید.
        </div>
        <div class="bottom-btns">
          <button class="btn btn-light" (click)="resetDefault()">بازگردانی پیش‌فرض</button>
          <button class="btn btn-outline" (click)="save(false)" [disabled]="saving">
            {{selectedKey === serverActive ? 'ذخیره تغییرات قالب فعال' : 'ذخیره پیش‌نویس این قالب'}}
          </button>
          <button class="btn btn-primary" (click)="save(true)" [disabled]="saving">
            {{saving ? 'در حال ذخیره...' : 'ذخیره و فعال‌سازی این قالب روی سایت'}}
          </button>
        </div>
      </div>
    </section>
  </ng-container>
  <div class="pv-backdrop" *ngIf="previewFullscreen" (click)="previewFullscreen = false"></div>
  `,
  styles: [`
    .page-head { display:flex; justify-content:space-between; align-items:flex-start; gap:14px; margin-bottom:18px; flex-wrap:wrap; }
    .page-head h1 { margin:0; font-size:25px; }
    .sub-line { margin:4px 0 0; font-size:13.5px; }
    .head-btns { display:flex; gap:8px; flex-wrap:wrap; }
    .intro-box { line-height:1.9; font-size:13.5px; margin-bottom:20px; }
    .sec-block { margin-bottom:22px; }
    .sec-head { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:16px; }
    .sec-head h2, .ed-top h2, .pv-title h2 { margin:0; font-size:18px; }
    .hint { font-size:12.5px; }

    /* Template gallery */
    .tpl-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(265px, 1fr)); gap:16px; }
    .tpl-body { padding:14px 16px 16px; }
    .tpl-title-row { display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; }
    .tpl-title-row h3 { margin:0; font-size:16.5px; }
    .mb-6 { margin-bottom:6px; }
    .tpl-body p { margin:0 0 10px; font-size:12.5px; line-height:1.8; min-height:45px; }
    .swatches { display:flex; align-items:center; gap:6px; font-size:11px; }
    .swatches span { width:16px; height:16px; border-radius:50%; border:1px solid rgba(0,0,0,.12); display:inline-block; }
    .swatches em { font-style:normal; margin-right:auto; font-size:11px; }

    /* Preview */
    .pv-card { overflow:hidden; }
    .pv-card.pv-full { position:fixed; inset:12px; z-index:1501; display:flex; flex-direction:column; margin:0; box-shadow:0 30px 90px rgba(0,0,0,.35); }
    .pv-backdrop { position:fixed; inset:0; background:rgba(10,20,25,.65); z-index:1500; }
    .pv-head { padding:14px 18px; display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; border-bottom:1px solid var(--line); background:#fff; }
    .pv-title { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
    .pv-title .badge { font-size:11px; padding:4px 9px; }
    .pv-tools { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
    .seg { display:inline-flex; background:#f1f5f7; border-radius:10px; padding:3px; }
    .seg button { border:0; background:transparent; padding:6px 12px; border-radius:8px; font-size:12.5px; font-weight:600; color:#52656e; }
    .seg button.on { background:#fff; color:var(--primary); box-shadow:0 1px 4px rgba(0,0,0,.1); }
    .pv-viewport { background:#e9eef2; max-height:620px; overflow:auto; padding:16px; display:flex; justify-content:center; align-items:flex-start; }
    .pv-viewport.pv-viewport-full { max-height:none; flex:1; }
    .pv-frame { width:100%; margin-inline:auto; background:#fff; border-radius:12px; overflow:hidden; box-shadow:0 10px 30px rgba(15,30,40,.08); transition:width .25s ease; }
    .pv-frame.pv-tablet { width:min(768px, 100%); }
    .pv-frame.pv-mobile { width:min(390px, 100%); }
    .pv-foot { padding:10px 18px; font-size:12px; border-top:1px solid var(--line); background:#fff; }

    /* Editor */
    .ed-top { display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px; margin-bottom:16px; }
    .ed-actions-inline { display:flex; gap:8px; flex-wrap:wrap; }
    .tabs { display:flex; gap:6px; flex-wrap:wrap; border-bottom:1px solid var(--line); padding-bottom:12px; margin-bottom:20px; }
    .tabs button { border:1px solid var(--line); background:#f9fbfc; color:#4b6069; padding:9px 16px; border-radius:10px; font-weight:600; font-size:13.5px; }
    .tabs button.active { background:var(--primary); color:#fff; border-color:var(--primary); }
    .form-grid-3 { grid-template-columns:repeat(3, 1fr); }
    .form-grid-2 { grid-template-columns:1fr 1fr; }
    .hl-input { border-color:#8fd3c8 !important; background:#f6fffd !important; font-weight:700; }
    .sub-h { font-size:16px; margin:14px 0 12px; }
    .link-chips { display:flex; gap:6px; margin-top:6px; flex-wrap:wrap; }
    .link-chips button { border:1px solid var(--line); background:#f8fafb; color:var(--primary); border-radius:7px; padding:2px 9px; font-size:11.5px; direction:ltr; }

    .palette-row { display:flex; flex-wrap:wrap; gap:10px; }
    .pal-chip { display:inline-flex; align-items:center; gap:8px; border:1px solid var(--line); background:#fff; border-radius:999px; padding:7px 13px; font-size:12.5px; font-weight:600; color:#374b53; }
    .pal-chip:hover { border-color:var(--primary); background:var(--primary-soft); }
    .pal-dots { display:inline-flex; }
    .pal-dots i { width:14px; height:14px; border-radius:50%; display:inline-block; margin-left:-4px; }
    .color-row { display:flex; gap:8px; align-items:center; }
    .color-well { width:48px; height:46px; padding:3px; flex-shrink:0; cursor:pointer; border-radius:10px; }
    .hex-in { direction:ltr; text-align:center; font-family:monospace; }

    .img-pick-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(115px, 1fr)); gap:10px; }
    .img-pick { border:2px solid var(--line); background:#fff; border-radius:12px; padding:8px 6px 6px; display:flex; flex-direction:column; align-items:center; gap:6px; }
    .img-pick img { height:56px; width:100%; object-fit:contain; }
    .img-pick span { font-size:11px; color:#4b6069; }
    .img-pick.picked { border-color:var(--primary); background:var(--primary-soft); }

    .list-head { display:flex; justify-content:space-between; align-items:center; margin:12px 0 14px; gap:10px; }
    .item-card { border:1px solid var(--line); border-radius:14px; padding:14px 16px; background:#fbfdfd; margin-bottom:12px; }
    .item-head { display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; font-size:14px; }
    .item-tools { display:flex; gap:5px; }
    .icon-title-row { display:flex; gap:10px; align-items:flex-end; }
    .icon-field { width:145px; flex-shrink:0; }
    .icon-field label { display:block; }
    .icon-input-wrap { display:flex; gap:6px; }
    .icon-preview { width:46px; height:46px; flex-shrink:0; border:1px solid #d8e3e7; border-radius:10px; background:#fff; font-size:22px; display:flex; align-items:center; justify-content:center; }
    .icon-preview:hover { background:var(--primary-soft); border-color:var(--primary); }
    .grow { flex:1; min-width:0; }
    .emoji-panel { display:flex; flex-wrap:wrap; gap:6px; padding:10px; background:#fff; border:1px solid var(--line); border-radius:12px; margin-top:10px; }
    .emoji-panel button { border:1px solid #eef3f5; background:#f9fbfb; border-radius:8px; width:38px; height:38px; font-size:20px; display:flex; align-items:center; justify-content:center; }
    .emoji-panel button:hover { background:var(--primary-soft); transform:scale(1.1); }
    .mini-btn { border:1px solid var(--line); background:#fff; color:#41545d; border-radius:8px; padding:4px 10px; font-size:12px; font-weight:600; }
    .mini-btn:hover:not(:disabled) { border-color:var(--primary); color:var(--primary); }
    .mini-btn:disabled { opacity:.4; cursor:default; }
    .mini-btn.del { color:var(--danger); border-color:#f6d2d2; background:var(--danger-soft); align-self:center; }
    .stats-edit-row { display:flex; gap:8px; margin-bottom:8px; align-items:center; }
    .stats-edit-row .stat-val { width:145px; flex-shrink:0; font-weight:700; }

    .bottom-bar { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-top:22px; padding-top:18px; border-top:1px solid var(--line); }
    .bottom-btns { display:flex; gap:8px; flex-wrap:wrap; margin-right:auto; }
    .dirty-note { color:#b7791f; font-size:13px; font-weight:600; }

    @media (max-width: 1050px) {
      .form-grid-3 { grid-template-columns:1fr; }
    }
    @media (max-width: 620px) {
      .tpl-grid { grid-template-columns:1fr; }
    }
    @media (max-width: 700px) {
      .icon-title-row { flex-wrap:wrap; }
      .icon-field { width:100%; }
      .bottom-btns, .head-btns { width:100%; }
      .bottom-btns .btn, .head-btns .btn { flex:1 1 100%; }
    }
  `]
})
export class AdminLandingComponent implements OnInit {
  meta = LANDING_TEMPLATE_META;
  palettes = LANDING_PALETTES;
  presetImages = LANDING_PRESET_IMAGES;
  emojis = LANDING_EMOJIS;

  tabs: { key: EditorTab; label: string }[] = [
    { key: 'hero', label: 'هیرو و دکمه‌ها' },
    { key: 'design', label: 'رنگ‌ها و تصویر' },
    { key: 'features', label: 'مزایا' },
    { key: 'impact', label: 'آمار و تأثیر' },
    { key: 'steps', label: 'قدم‌ها و دعوت پایانی' }
  ];

  loading = true;
  saving = false;
  serverActive = 'eco-3d';
  selectedKey = 'eco-3d';
  activeTab: EditorTab = 'hero';
  previewMode: DeviceMode = 'desktop';
  previewFullscreen = false;
  emojiTarget: string | null = null;

  serverTemplates: Record<string, LandingContent> = {};
  drafts: Record<string, LandingContent> = {};
  dirtyMap: Record<string, boolean> = {};

  constructor(private api: ApiService, private toast: ToastService) {}

  ngOnInit(): void {
    this.load();
  }

  get draft(): LandingContent {
    if (!this.drafts[this.selectedKey]) {
      this.drafts[this.selectedKey] = defaultLandingContent(this.selectedKey);
    }
    return this.drafts[this.selectedKey];
  }

  get selectedMeta(): LandingTemplateMeta {
    return this.meta.find(m => m.key === this.selectedKey) || this.meta[0];
  }

  load(): void {
    this.loading = true;
    this.api.adminGetLanding().subscribe({
      next: res => {
        if (res.availableTemplates?.length) {
          this.meta = LANDING_TEMPLATE_META.map(local => {
            const remote = res.availableTemplates.find(r => r.key === local.key);
            return remote
              ? { ...local, name: remote.name || local.name, description: remote.description || local.description, badgeText: remote.badgeText || local.badgeText }
              : local;
          });
        }
        this.applyServerData(res.activeTemplate, res.templates || {});
        this.selectedKey = this.serverActive || 'eco-3d';
        this.loading = false;
      },
      error: err => {
        this.loading = false;
        this.toast.error(err?.error?.message || 'خطا در دریافت اطلاعات لندینگ');
      }
    });
  }

  private applyServerData(active: string, templates: Record<string, LandingContent>): void {
    this.serverActive = active || 'eco-3d';
    this.serverTemplates = {};
    this.drafts = {};
    for (const m of this.meta) {
      const content = ensureLandingContent(m.key, templates[m.key]);
      this.serverTemplates[m.key] = JSON.parse(JSON.stringify(content));
      this.drafts[m.key] = content;
      this.dirtyMap[m.key] = false;
    }
  }

  selectTemplate(key: string): void {
    this.selectedKey = key;
    this.emojiTarget = null;
  }

  metaName(key: string): string {
    return this.meta.find(m => m.key === key)?.name || key;
  }

  isDirty(key: string): boolean {
    return !!this.dirtyMap[key];
  }

  refreshDirty(): void {
    const orig = this.serverTemplates[this.selectedKey];
    const cur = this.drafts[this.selectedKey];
    this.dirtyMap[this.selectedKey] = !orig || JSON.stringify(orig) !== JSON.stringify(cur);
  }

  save(publish: boolean): void {
    if (this.saving) return;
    this.saving = true;
    const wasActive = this.selectedKey === this.serverActive;
    const payload = {
      activeTemplate: publish ? this.selectedKey : this.serverActive,
      templateKey: this.selectedKey,
      content: JSON.parse(JSON.stringify(this.draft))
    };

    this.api.adminSaveLanding(payload).subscribe({
      next: res => {
        this.saving = false;
        this.serverActive = res.activeTemplate || this.serverActive;
        if (res.templates) {
          for (const m of this.meta) {
            if (res.templates[m.key]) {
              this.serverTemplates[m.key] = ensureLandingContent(m.key, res.templates[m.key]);
            }
          }
        }
        // Sync only the just-saved draft so other tabs' unsaved edits remain untouched
        this.drafts[this.selectedKey] = ensureLandingContent(
          this.selectedKey,
          res.templates?.[this.selectedKey] || payload.content
        );
        this.refreshDirty();

        const name = this.metaName(this.selectedKey);
        if (publish) {
          this.toast.success(`قالب «${name}» ذخیره شد و روی سایت فعال شد.`);
        } else if (wasActive) {
          this.toast.success('تغییرات قالب فعال ذخیره شد و برای کاربران قابل مشاهده است.');
        } else {
          this.toast.success(`پیش‌نویس قالب «${name}» ذخیره شد. برای نمایش به کاربران آن را فعال کنید.`);
        }
      },
      error: err => {
        this.saving = false;
        this.toast.error(err?.error?.message || 'خطا در ذخیره اطلاعات لندینگ');
      }
    });
  }

  resetDefault(): void {
    if (!confirm(`متن‌ها، رنگ‌ها و لیست‌های قالب «${this.selectedMeta.name}» به حالت پیش‌فرض برگردند؟\n(تا زمان کلیک روی «ذخیره» روی سایت اعمال نمی‌شود)`)) return;
    this.drafts[this.selectedKey] = defaultLandingContent(this.selectedKey);
    this.emojiTarget = null;
    this.refreshDirty();
    this.toast.info('مقادیر پیش‌فرض در فرم و پیش‌نمایش بارگذاری شد. برای ثبت نهایی ذخیره کنید.');
  }

  revertDraft(): void {
    if (this.serverTemplates[this.selectedKey]) {
      this.drafts[this.selectedKey] = JSON.parse(JSON.stringify(this.serverTemplates[this.selectedKey]));
      this.dirtyMap[this.selectedKey] = false;
      this.emojiTarget = null;
      this.toast.info('تغییرات ذخیره‌نشده این قالب انصراف داده شد.');
    }
  }

  hex6(v: string): string {
    if (!v) return '#000000';
    const s = v.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(s)) return s;
    if (/^#[0-9a-fA-F]{3}$/.test(s)) {
      return '#' + s[1] + s[1] + s[2] + s[2] + s[3] + s[3];
    }
    return '#10b981';
  }

  applyPalette(p: { primary: string; accent: string; bg: string }): void {
    this.draft.primaryColor = p.primary;
    this.draft.accentColor = p.accent;
    this.draft.bgColor = p.bg;
    this.refreshDirty();
  }

  toggleEmoji(id: string): void {
    this.emojiTarget = this.emojiTarget === id ? null : id;
  }

  pickEmoji(item: LandingFeatureItem, emoji: string): void {
    item.icon = emoji;
    this.emojiTarget = null;
    this.refreshDirty();
  }

  addStat(): void {
    if (this.draft.stats.length >= 12) { this.limitToast(); return; }
    this.draft.stats.push({ value: '۱۰۰٪', label: 'عنوان آمار جدید' });
    this.refreshDirty();
  }

  removeStat(i: number): void {
    this.draft.stats.splice(i, 1);
    this.refreshDirty();
  }

  addFeatureItem(k: FeatureListKey): void {
    const arr = this.draft[k];
    if (arr.length >= 12) { this.limitToast(); return; }
    arr.push({ icon: '✨', title: 'عنوان جدید', text: 'توضیح کوتاه درباره این مورد را اینجا بنویسید.' });
    this.refreshDirty();
  }

  removeFeatureItem(k: FeatureListKey, i: number): void {
    this.draft[k].splice(i, 1);
    this.refreshDirty();
  }

  moveItem(arr: any[], i: number, dir: -1 | 1): void {
    const j = i + dir;
    if (j < 0 || j >= arr.length) return;
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
    this.refreshDirty();
  }

  private limitToast(): void {
    this.toast.info('حداکثر تعداد مجاز هر بخش ۱۲ مورد است.');
  }
}
