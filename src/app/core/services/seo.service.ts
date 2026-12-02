import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { REQUEST } from '@angular/core';
import { LanguageService } from './language.service';

export interface SeoPage {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
}

const DEFAULT_IMAGE = '/og.png';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly request = inject(REQUEST, { optional: true });
  private readonly language = inject(LanguageService);

  apply(page: SeoPage): void {
    const lang = this.language.lang();
    const url = this.absolute(page.path);
    const image = this.absolute(page.image || DEFAULT_IMAGE);

    this.title.setTitle(page.title);
    this.upsert({ name: 'description', content: page.description }, 'name="description"');
    this.upsert({ property: 'og:title', content: page.title }, 'property="og:title"');
    this.upsert({ property: 'og:description', content: page.description }, 'property="og:description"');
    this.upsert({ property: 'og:type', content: page.type ?? 'website' }, 'property="og:type"');
    this.upsert({ property: 'og:url', content: url }, 'property="og:url"');
    this.upsert({ property: 'og:image', content: image }, 'property="og:image"');
    this.upsert({ property: 'og:image:width', content: '1200' }, 'property="og:image:width"');
    this.upsert({ property: 'og:image:height', content: '630' }, 'property="og:image:height"');
    this.upsert({ property: 'og:image:alt', content: page.title }, 'property="og:image:alt"');
    this.upsert({ name: 'twitter:card', content: 'summary_large_image' }, 'name="twitter:card"');
    this.upsert({ name: 'twitter:title', content: page.title }, 'name="twitter:title"');
    this.upsert({ name: 'twitter:description', content: page.description }, 'name="twitter:description"');
    this.upsert({ name: 'twitter:image', content: image }, 'name="twitter:image"');
    this.upsert({ property: 'og:locale', content: lang === 'es' ? 'es_PE' : 'en_US' }, 'property="og:locale"');
    this.setCanonical(url);
  }

  private upsert(tag: Record<string, string>, selector: string): void {
    this.meta.updateTag(tag, selector);
  }

  private setCanonical(url: string): void {
    const head = this.document.head;
    let link = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private absolute(path: string): string {
    if (path.startsWith('http://') || path.startsWith('https://')) {
      return path;
    }
    const origin = this.origin().replace(/\/$/, '');
    return `${origin}${path.startsWith('/') ? path : `/${path}`}`;
  }

  private origin(): string {
    if (this.request?.url) {
      return new URL(this.request.url).origin;
    }
    return this.document.location.origin;
  }
}
