import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-experience',
  imports: [RouterLink, TranslocoPipe],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  protected readonly entries = [
    { id: 'study', project: '' },
    { id: 'omnira', project: 'omnira' },
  ] as const;
}
