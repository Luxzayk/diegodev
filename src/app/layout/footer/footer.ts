import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { CONTACT } from '../../core/data/contact.data';
import { GITHUB_PATH, LINKEDIN_PATH } from '../../shared/icons/brand-icons';

@Component({
  selector: 'app-footer',
  imports: [TranslocoPipe],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly year = new Date().getFullYear();
  protected readonly github = CONTACT.github;
  protected readonly linkedin = CONTACT.linkedin;
  protected readonly githubPath = GITHUB_PATH;
  protected readonly linkedinPath = LINKEDIN_PATH;
}
