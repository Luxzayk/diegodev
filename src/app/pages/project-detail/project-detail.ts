import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { translateSignal, TranslocoPipe } from '@jsverse/transloco';
import { PROJECTS } from '../../core/data/projects';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, TranslocoPipe],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetail {
  private readonly title = inject(Title);
  private readonly missingTitle = translateSignal('meta.projectMissing');

  readonly slug = input('');

  protected readonly project = computed(
    () => PROJECTS.find((item) => item.slug === this.slug()) ?? null,
  );

  protected readonly titleKey = computed(() => `projects.items.${this.slug()}.title`);
  protected readonly summaryKey = computed(() => `projects.items.${this.slug()}.summary`);

  constructor() {
    effect(() => {
      const missing = this.missingTitle();
      if (!this.project() && missing) {
        this.title.setTitle(missing);
      }
    });
  }
}
