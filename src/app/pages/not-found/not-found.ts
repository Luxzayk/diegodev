import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { translateSignal, TranslocoPipe } from '@jsverse/transloco';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, TranslocoPipe],
  templateUrl: './not-found.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {
  private readonly seo = inject(SeoService);
  private readonly router = inject(Router);
  private readonly pageTitle = translateSignal('meta.notFoundTitle');
  private readonly description = translateSignal('meta.notFoundDescription');

  constructor() {
    effect(() => {
      const title = this.pageTitle();
      const description = this.description();
      if (title && description) {
        this.seo.apply({
          title,
          description,
          path: this.router.url.split(/[?#]/)[0] || '/',
        });
      }
    });
  }
}
