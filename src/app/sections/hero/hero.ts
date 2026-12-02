import { NgOptimizedImage } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  NgZone,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { PROJECTS } from '../../core/data/projects.data';
import { LanguageService } from '../../core/services/language.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-hero',
  imports: [NgOptimizedImage, RevealDirective, RouterLink, TranslocoPipe],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly language = inject(LanguageService);

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  private readonly spot = viewChild<ElementRef<HTMLElement>>('spot');

  readonly cards = PROJECTS.filter((project) => project.featured).slice(0, 3);

  constructor() {
    afterNextRender(() => this.armSpotlight());
  }

  private armSpotlight(): void {
    const spot = this.spot()?.nativeElement;
    const hero = this.host.nativeElement.querySelector('.hero');
    if (!spot || !(hero instanceof HTMLElement)) {
      return;
    }
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) {
      return;
    }

    const move = (event: PointerEvent): void => {
      if (event.pointerType === 'touch') {
        return;
      }
      const rect = hero.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      spot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      spot.style.opacity = '1';
    };
    const leave = (): void => {
      spot.style.opacity = '0';
    };

    this.zone.runOutsideAngular(() => {
      hero.addEventListener('pointermove', move);
      hero.addEventListener('pointerleave', leave);
    });
    this.destroyRef.onDestroy(() => {
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', leave);
    });
  }
}
