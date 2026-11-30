import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
  numberAttribute,
  PLATFORM_ID,
} from '@angular/core';

@Directive({
  selector: '[appReveal]',
  host: {
    '[style.--reveal-delay]': 'delay() + "ms"',
  },
})
export class RevealDirective {
  readonly delay = input(0, { transform: numberAttribute });

  private readonly element = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);

  constructor() {
    afterNextRender(() => this.arm());
  }

  private arm(): void {
    const node = this.element.nativeElement;
    if (!isPlatformBrowser(this.platformId) || this.prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      node.classList.add('is-revealed');
      return;
    }

    const revealIfEntered = (): void => {
      const box = node.getBoundingClientRect();
      if (box.height === 0 || box.top >= window.innerHeight) {
        return;
      }
      node.classList.add('is-revealed');
      observer.disconnect();
      window.removeEventListener('scroll', revealIfEntered);
    };
    const observer = new IntersectionObserver(revealIfEntered);
    observer.observe(node);
    window.addEventListener('scroll', revealIfEntered, { passive: true });
    this.destroyRef.onDestroy(() => {
      observer.disconnect();
      window.removeEventListener('scroll', revealIfEntered);
    });
  }

  private prefersReducedMotion(): boolean {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
}
