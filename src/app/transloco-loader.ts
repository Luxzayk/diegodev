import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { REQUEST } from '@angular/core';
import { Translation, TranslocoLoader } from '@jsverse/transloco';

@Injectable({ providedIn: 'root' })
export class TranslocoHttpLoader implements TranslocoLoader {
  private readonly http = inject(HttpClient);
  private readonly request = inject(REQUEST, { optional: true });

  getTranslation(lang: string) {
    const path = `/i18n/${lang}.json`;
    const url = this.request?.url ? new URL(path, this.request.url).href : path;
    return this.http.get<Translation>(url);
  }
}
