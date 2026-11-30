import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { translateSignal, TranslocoPipe } from '@jsverse/transloco';
import { PROJECTS, ProjectImage } from '../../core/data/projects.data';
import { LanguageService } from '../../core/services/language.service';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-project-detail',
  imports: [NgOptimizedImage, RouterLink, TranslocoPipe],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetail {
  private readonly seo = inject(SeoService);
  private readonly missingTitle = translateSignal('meta.projectMissing');
  private readonly missingDescription = translateSignal('meta.projectMissingDescription');

  protected readonly language = inject(LanguageService);
  readonly slug = input('');

  private readonly hiddenImages = signal<ReadonlySet<string>>(new Set());

  protected readonly project = computed(
    () => PROJECTS.find((item) => item.slug === this.slug()) ?? null,
  );

  protected readonly screenshots = computed(() => {
    const item = this.project();
    if (!item) {
      return [] as ProjectImage[];
    }
    const hidden = this.hiddenImages();
    return item.images.filter((image) => !hidden.has(image.src));
  });

  constructor() {
    effect(() => {
      const item = this.project();
      const lang = this.language.lang();
      if (item) {
        const image = item.images[0];
        this.seo.apply({
          title: item.title,
          description: item.summary[lang],
          path: `/projects/${item.slug}`,
          image: image?.src,
          type: 'article',
        });
        return;
      }
      const missing = this.missingTitle();
      const description = this.missingDescription();
      if (this.slug() && missing && description) {
        this.seo.apply({
          title: missing,
          description,
          path: `/projects/${this.slug()}`,
        });
      }
    });
  }

  protected hideImage(src: string): void {
    this.hiddenImages.update((current) => new Set(current).add(src));
  }
}
