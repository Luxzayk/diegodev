import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { afterNextRender, DestroyRef, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

export type ThemeChoice = 'light' | 'dark';

const STORAGE_KEY = 'theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  /** El valor guardado manda. Si no hay, el signal sigue al sistema y el CSS también. */
  readonly theme = signal<ThemeChoice>('light');

  constructor() {
    afterNextRender(() => {
      const stored = this.readStored();
      if (stored) {
        this.theme.set(stored);
        this.apply(stored);
        return;
      }
      if (typeof matchMedia !== 'function') {
        return;
      }
      const media = matchMedia('(prefers-color-scheme: dark)');
      const sync = () => this.theme.set(media.matches ? 'dark' : 'light');
      sync();
      media.addEventListener('change', sync);
      this.destroyRef.onDestroy(() => media.removeEventListener('change', sync));
    });
  }

  toggle(): void {
    const next: ThemeChoice = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    this.apply(next);
    this.persist(next);
  }

  private apply(theme: ThemeChoice): void {
    this.document.documentElement.setAttribute('data-theme', theme);
  }

  private readStored(): ThemeChoice | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  }

  private persist(theme: ThemeChoice): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // La elección sigue aplicada en el documento.
    }
  }
}
