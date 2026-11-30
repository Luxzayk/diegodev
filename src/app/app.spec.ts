import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTransloco, Translation, TranslocoLoader } from '@jsverse/transloco';
import { of } from 'rxjs';
import { App } from './app';
import { routes } from './app.routes';

class TestLoader implements TranslocoLoader {
  getTranslation() {
    return of<Translation>({
      a11y: { skip: 'Saltar al contenido' },
      header: {
        name: 'Diego',
        navLabel: 'Secciones',
        about: 'Sobre mí',
        projects: 'Proyectos',
        skills: 'Habilidades',
        contact: 'Contacto',
        openMenu: 'Abrir menú',
        closeMenu: 'Cerrar menú',
        language: 'Idioma',
        langEs: 'Es',
        langEn: 'En',
        themeToDark: 'Tema oscuro',
        themeToLight: 'Tema claro',
      },
      footer: { note: 'Portfolio de Diego.' },
    });
  }
}

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter(routes),
        provideHttpClient(),
        provideTransloco({
          config: {
            availableLangs: ['es', 'en'],
            defaultLang: 'es',
            fallbackLang: 'es',
            reRenderOnLangChange: true,
          },
          loader: TestLoader,
        }),
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the shell', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.skip-link')?.textContent).toContain('Saltar al contenido');
    expect(compiled.querySelector('app-header')).toBeTruthy();
    expect(compiled.querySelector('app-footer')).toBeTruthy();
    const labels = [...compiled.querySelectorAll('.header__link')].map((link) =>
      link.textContent?.trim(),
    );
    expect(labels).toEqual(['Proyectos', 'Sobre mí', 'Habilidades', 'Contacto']);
    expect(compiled.querySelector('.header__langs')?.getAttribute('aria-label')).toBe('Idioma');
  });
});
