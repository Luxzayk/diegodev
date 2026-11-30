import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { translateSignal, TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, TranslocoPipe],
  templateUrl: './not-found.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {
  private readonly title = inject(Title);
  private readonly pageTitle = translateSignal('meta.notFoundTitle');

  constructor() {
    effect(() => {
      const value = this.pageTitle();
      if (value) {
        this.title.setTitle(value);
      }
    });
  }
}
