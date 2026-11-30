import { isPlatformBrowser, NgOptimizedImage } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { ABOUT_STATS } from '../../core/data/about.data';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [NgOptimizedImage, RevealDirective, TranslocoPipe],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly stats = ABOUT_STATS;
  protected readonly photoMissing = signal(false);
  protected readonly counts = signal<Readonly<Record<string, number>>>(this.finalCounts());

  private readonly statsList = viewChild<ElementRef<HTMLElement>>('statList');
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);
  private frame = 0;

  constructor() {
    afterNextRender(() => this.armCounters());
  }

  protected hidePhoto(): void {
    this.photoMissing.set(true);
  }

  private armCounters(): void {
    const node = this.statsList()?.nativeElement;
    if (!isPlatformBrowser(this.platformId) || !node) {
      return;
    }
    if (this.prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      this.counts.set(this.finalCounts());
      return;
    }

    this.counts.set(this.zeroCounts());
    const start = (): void => {
      const box = node.getBoundingClientRect();
      if (box.height === 0 || box.top >= window.innerHeight) {
        return;
      }
      observer.disconnect();
      window.removeEventListener('scroll', start);
      this.animate();
    };
    const observer = new IntersectionObserver(start);
    observer.observe(node);
    window.addEventListener('scroll', start, { passive: true });
    this.destroyRef.onDestroy(() => {
      observer.disconnect();
      window.removeEventListener('scroll', start);
      cancelAnimationFrame(this.frame);
    });
  }

  private animate(): void {
    const started = performance.now();
    const duration = 900;
    const tick = (now: number): void => {
      const next: Record<string, number> = {};
      let done = true;
      for (const [index, stat] of this.stats.entries()) {
        const progress = Math.min(1, Math.max(0, (now - started - index * 80) / duration));
        if (progress < 1) {
          done = false;
        }
        const eased = 1 - (1 - progress) ** 3;
        next[stat.id] = Math.round(eased * stat.value);
      }
      this.counts.set(next);
      if (!done) {
        this.frame = requestAnimationFrame(tick);
      }
    };
    this.frame = requestAnimationFrame(tick);
  }

  private finalCounts(): Record<string, number> {
    return Object.fromEntries(this.stats.map((stat) => [stat.id, stat.value]));
  }

  private zeroCounts(): Record<string, number> {
    return Object.fromEntries(this.stats.map((stat) => [stat.id, 0]));
  }

  private prefersReducedMotion(): boolean {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
}
