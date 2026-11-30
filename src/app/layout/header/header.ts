import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  NgZone,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { LanguageService } from '../../core/services/language.service';
import { ThemeService } from '../../core/services/theme.service';

const SECTION_IDS = ['about', 'projects', 'skills', 'contact'] as const;

@Component({
  selector: 'app-header',
  imports: [RouterLink, TranslocoPipe],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeMenu()',
  },
})
export class Header {
  protected readonly language = inject(LanguageService);
  protected readonly theme = inject(ThemeService);
  protected readonly menuOpen = signal(false);
  protected readonly links = [
    { id: 'projects', key: 'header.projects' },
    { id: 'about', key: 'header.about' },
    { id: 'skills', key: 'header.skills' },
    { id: 'contact', key: 'header.contact' },
  ] as const;

  private readonly router = inject(Router);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly progress = viewChild<ElementRef<HTMLElement>>('progress');
  private readonly path = signal(this.router.url);
  private readonly activeSection = signal<string | null>(null);
  private spyObserver: IntersectionObserver | null = null;
  private spyFrame = 0;
  private removeSpyScroll: (() => void) | null = null;
  private removeProgress: (() => void) | null = null;

  constructor() {
    const subscription = this.router.events.subscribe((event) => {
      if (!(event instanceof NavigationEnd)) {
        return;
      }
      this.path.set(event.urlAfterRedirects);
      if (!this.isBrowser) {
        return;
      }
      requestAnimationFrame(() => this.bindSpy());
    });

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
      this.teardownSpy();
      this.removeProgress?.();
    });

    afterNextRender(() => {
      this.armProgress();
      this.bindSpy();
    });
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected currentState(id: string): 'page' | 'location' | null {
    const path = this.path().split(/[?#]/)[0];
    if (path.startsWith('/projects/')) {
      return id === 'projects' ? 'page' : null;
    }
    return this.activeSection() === id ? 'location' : null;
  }

  private armProgress(): void {
    const bar = this.progress()?.nativeElement;
    if (!bar) {
      return;
    }
    let frame = 0;
    const update = (): void => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = (): void => {
      if (frame) {
        return;
      }
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    this.removeProgress = () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) {
        cancelAnimationFrame(frame);
      }
    };
  }

  private bindSpy(): void {
    this.teardownSpy();
    if (!this.isBrowser || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (section): section is HTMLElement => section !== null,
    );
    if (sections.length === 0) {
      this.activeSection.set(null);
      return;
    }

    this.zone.runOutsideAngular(() => {
      const onScroll = (): void => this.schedulePick();
      this.spyObserver = new IntersectionObserver(() => this.schedulePick(), {
        rootMargin: '-30% 0px -60% 0px',
        threshold: [0, 0.25, 0.5, 1],
      });
      for (const section of sections) {
        this.spyObserver.observe(section);
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      this.removeSpyScroll = () => window.removeEventListener('scroll', onScroll);
      this.schedulePick();
    });
  }

  private schedulePick(): void {
    if (this.spyFrame) {
      return;
    }
    this.spyFrame = requestAnimationFrame(() => {
      this.spyFrame = 0;
      this.pickSection();
    });
  }

  private pickSection(): void {
    const marker = window.innerHeight * 0.32;
    const ids = SECTION_IDS.filter((id) => document.getElementById(id));
    let current: string | null = null;
    for (const id of ids) {
      const section = document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= marker) {
        current = id;
      }
    }
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom && ids.length > 0) {
      current = ids[ids.length - 1];
    }
    if (this.activeSection() === current) {
      return;
    }
    this.zone.run(() => this.activeSection.set(current));
  }

  private teardownSpy(): void {
    this.spyObserver?.disconnect();
    this.spyObserver = null;
    this.removeSpyScroll?.();
    this.removeSpyScroll = null;
    if (this.spyFrame) {
      cancelAnimationFrame(this.spyFrame);
      this.spyFrame = 0;
    }
  }
}
