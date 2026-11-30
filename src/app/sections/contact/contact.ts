import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { CONTACT } from '../../core/data/contact.data';
import { LanguageService } from '../../core/services/language.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-contact',
  imports: [RevealDirective, TranslocoPipe],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  private readonly language = inject(LanguageService);

  protected readonly email = CONTACT.email;
  protected readonly github = CONTACT.github;
  protected readonly linkedin = CONTACT.linkedin;
  protected readonly cvHref = computed(() => CONTACT.cv[this.language.lang()]);
}
