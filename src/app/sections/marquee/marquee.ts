import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
} from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { FEATURED_SKILLS } from '../../core/data/skills.data';
import { TechIcon } from '../../shared/components/tech-icon/tech-icon';

@Component({
  selector: 'app-marquee',
  imports: [TechIcon, TranslocoPipe],
  templateUrl: './marquee.html',
  styleUrl: './marquee.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Marquee {
  readonly technologies = FEATURED_SKILLS;

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.arm());
  }

  private arm(): void {
    const track = this.host.nativeElement.querySelector('.marquee__track');
    if (!(track instanceof HTMLElement)) {
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const root = document.documentElement;
    const sync = (): void => {
      const box = this.host.nativeElement.getBoundingClientRect();
      const visible = box.height > 0 && box.top < window.innerHeight && box.bottom > 0;
      track.classList.toggle('is-running', visible);
      if (visible) {
        root.dataset['motion'] = 'marquee';
      } else if (root.dataset['motion'] === 'marquee') {
        delete root.dataset['motion'];
      }
    };

    const observer = new IntersectionObserver(sync);
    observer.observe(this.host.nativeElement);
    window.addEventListener('scroll', sync, { passive: true });
    sync();
    this.destroyRef.onDestroy(() => {
      observer.disconnect();
      window.removeEventListener('scroll', sync);
      if (root.dataset['motion'] === 'marquee') {
        delete root.dataset['motion'];
      }
    });
  }
}
