import { Directive, ElementRef, Input, NgZone, OnDestroy, OnInit } from '@angular/core';

@Directive({
  selector: '[appTiltScene]',
  standalone: true
})
export class TiltSceneDirective implements OnInit, OnDestroy {
  @Input() tiltMax = 12;

  private raf = 0;
  private targetX = 0;
  private targetY = 0;
  private currentX = 0;
  private currentY = 0;
  private listenerTarget: HTMLElement | null = null;

  constructor(private el: ElementRef<HTMLElement>, private zone: NgZone) {}

  ngOnInit(): void {
    this.zone.runOutsideAngular(() => {
      this.listenerTarget = this.el.nativeElement.parentElement || this.el.nativeElement;
      this.listenerTarget.addEventListener('mousemove', this.onMove);
      this.listenerTarget.addEventListener('mouseleave', this.onLeave);
    });
  }

  ngOnDestroy(): void {
    if (this.raf) cancelAnimationFrame(this.raf);
    if (this.listenerTarget) {
      this.listenerTarget.removeEventListener('mousemove', this.onMove);
      this.listenerTarget.removeEventListener('mouseleave', this.onLeave);
    }
  }

  private onMove = (e: MouseEvent): void => {
    const r = this.listenerTarget?.getBoundingClientRect() || this.el.nativeElement.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    const max = this.tiltMax || 12;
    this.targetY = px * max;
    this.targetX = -py * (max * 0.8);
    this.schedule();
  };

  private onLeave = (): void => {
    this.targetX = 0;
    this.targetY = 0;
    this.schedule();
  };

  private schedule(): void {
    if (!this.raf) this.raf = requestAnimationFrame(this.tick);
  }

  private tick = (): void => {
    this.currentX += (this.targetX - this.currentX) * 0.09;
    this.currentY += (this.targetY - this.currentY) * 0.09;

    const done = Math.abs(this.currentX - this.targetX) < 0.02 && Math.abs(this.currentY - this.targetY) < 0.02;
    if (done) {
      this.currentX = this.targetX;
      this.currentY = this.targetY;
    }
    this.el.nativeElement.style.transform = `rotateX(${this.currentX.toFixed(2)}deg) rotateY(${this.currentY.toFixed(2)}deg)`;
    this.raf = done ? 0 : requestAnimationFrame(this.tick);
  };
}
