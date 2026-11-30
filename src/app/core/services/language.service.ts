import { DOCUMENT, isPlatformBrowser, isPlatformServer } from '@angular/common';
import {
  afterNextRender,
  inject,
  Injectable,
  makeStateKey,
  PLATFORM_ID,
  REQUEST,
  signal,
  TransferState,
} from '@angular/core';
import { getBrowserLang, TranslocoService } from '@jsverse/transloco';
import { firstValueFrom, tap } from 'rxjs';

export const APP_LANGS = ['es', 'en'] as const;
export type AppLang = (typeof APP_LANGS)[number];

const STORAGE_KEY = 'lang';
const LANG_STATE_KEY = makeStateKey<AppLang>('app-lang');

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly transloco = inject(TranslocoService);
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly request = inject(REQUEST, { optional: true });
  private readonly transferState = inject(TransferState);

  readonly lang = signal<AppLang>(this.resolveInitial());

  constructor() {
    if (isPlatformServer(this.platformId)) {
      this.transferState.set(LANG_STATE_KEY, this.lang());
    }

    afterNextRender(() => {
      const preferred = this.readStored() ?? this.fromNavigator();
      if (preferred !== this.lang()) {
        this.set(preferred);
        return;
      }
      if (this.readStored() !== preferred) {
        this.persist(preferred);
      }
    });
  }

  loadInitial(): Promise<void> {
    return this.apply(this.lang(), false);
  }

  set(lang: AppLang): void {
    if (lang === this.lang()) {
      return;
    }
    void this.apply(lang, true);
  }

  toggle(): void {
    this.set(this.lang() === 'es' ? 'en' : 'es');
  }

  private resolveInitial(): AppLang {
    const transferred = this.transferState.get(LANG_STATE_KEY, null);
    if (transferred === 'es' || transferred === 'en') {
      return transferred;
    }
    if (isPlatformServer(this.platformId)) {
      return this.fromRequest();
    }
    return 'es';
  }

  private fromRequest(): AppLang {
    if (!this.request) {
      return 'es';
    }
    return (
      this.fromCookie(this.request.headers.get('cookie')) ??
      this.fromAcceptLanguage(this.request.headers.get('accept-language')) ??
      'es'
    );
  }

  private fromAcceptLanguage(header: string | null): AppLang | null {
    if (!header) {
      return null;
    }
    for (const part of header.split(',')) {
      const lang = normalizeLang(part.split(';')[0]);
      if (lang) {
        return lang;
      }
    }
    return null;
  }

  private fromCookie(header: string | null): AppLang | null {
    if (!header) {
      return null;
    }
    const pair = header
      .split(';')
      .map((part) => part.trim())
      .find((part) => part.startsWith(`${STORAGE_KEY}=`));
    return normalizeLang(pair?.slice(STORAGE_KEY.length + 1));
  }

  private fromNavigator(): AppLang {
    return normalizeLang(getBrowserLang()) ?? 'es';
  }

  private readStored(): AppLang | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }
    try {
      return normalizeLang(localStorage.getItem(STORAGE_KEY));
    } catch {
      return null;
    }
  }

  private persist(lang: AppLang): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // El idioma sigue en memoria si el almacenamiento está bloqueado.
    }
    this.document.cookie = `${STORAGE_KEY}=${lang}; Path=/; Max-Age=31536000; SameSite=Lax`;
  }

  private apply(lang: AppLang, persist: boolean): Promise<void> {
    return firstValueFrom(
      this.transloco.load(lang).pipe(
        tap(() => {
          this.lang.set(lang);
          this.transloco.setActiveLang(lang);
          this.document.documentElement.lang = lang;
          if (persist) {
            this.persist(lang);
          }
        }),
      ),
    ).then(() => undefined);
  }
}

function normalizeLang(value: string | null | undefined): AppLang | null {
  const code = value?.trim().toLowerCase().split('-')[0];
  return code === 'es' || code === 'en' ? code : null;
}
