import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { PROJECTS, Project, ProjectImage } from '../../core/data/projects.data';
import { LanguageService } from '../../core/services/language.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-projects',
  imports: [NgOptimizedImage, RevealDirective, RouterLink, TranslocoPipe],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  protected readonly language = inject(LanguageService);
  protected readonly featured = PROJECTS.filter((project) => project.featured);
  protected readonly rest = PROJECTS.filter((project) => !project.featured);

  private readonly hiddenImages = signal<ReadonlySet<string>>(new Set());

  protected cover(project: Project): ProjectImage | null {
    const image = project.images[0];
    if (!image || this.hiddenImages().has(image.src)) {
      return null;
    }
    return image;
  }

  protected hideImage(src: string): void {
    this.hiddenImages.update((current) => new Set(current).add(src));
  }
}
