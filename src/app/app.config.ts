import {
  ApplicationConfig,
  inject,
  isDevMode,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  ViewTransitionInfo,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';
import { provideClientHydration } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideTransloco } from '@jsverse/transloco';
import { routes } from './app.routes';
import { LanguageService } from './core/services/language.service';
import { TranslocoHttpLoader } from './transloco-loader';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({
        anchorScrolling: 'enabled',
        scrollPositionRestoration: 'enabled',
      }),
      withViewTransitions({
        skipInitialTransition: true,
        onViewTransitionCreated: markRouteTransition,
      }),
    ),
    provideClientHydration(),
    provideHttpClient(withFetch()),
    provideTransloco({
      config: {
        availableLangs: ['es', 'en'],
        defaultLang: 'es',
        fallbackLang: 'es',
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
      },
      loader: TranslocoHttpLoader,
    }),
    provideAppInitializer(() => inject(LanguageService).loadInitial()),
  ],
};

function routePath(snapshot: ActivatedRouteSnapshot): string {
  let current: ActivatedRouteSnapshot | null = snapshot;
  let path = '';
  while (current) {
    if (current.routeConfig) {
      path = current.routeConfig.path ?? '';
    }
    current = current.firstChild;
  }
  return path;
}

function markRouteTransition({ transition, from, to }: ViewTransitionInfo): void {
  const motion = transition as ViewTransition & { skipTransition?: () => void };
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    motion.skipTransition?.();
    return;
  }

  const forward = routePath(from) === '' && routePath(to) === 'projects/:slug';
  const back = routePath(from) === 'projects/:slug' && routePath(to) === '';
  const root = document.documentElement;
  root.classList.toggle('vt-forward', forward);
  root.classList.toggle('vt-back', back);
  transition.finished.finally(() => {
    root.classList.remove('vt-forward', 'vt-back');
  });
}
