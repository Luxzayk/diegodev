import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { translateSignal } from '@jsverse/transloco';
import { SeoService } from '../../core/services/seo.service';
import { About } from '../../sections/about/about';
import { Contact } from '../../sections/contact/contact';
import { Experience } from '../../sections/experience/experience';
import { Hero } from '../../sections/hero/hero';
import { Marquee } from '../../sections/marquee/marquee';
import { Projects } from '../../sections/projects/projects';
import { Skills } from '../../sections/skills/skills';

@Component({
  selector: 'app-home',
  imports: [Hero, Marquee, About, Projects, Skills, Experience, Contact],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private readonly seo = inject(SeoService);
  private readonly pageTitle = translateSignal('meta.homeTitle');
  private readonly description = translateSignal('meta.homeDescription');

  constructor() {
    effect(() => {
      const title = this.pageTitle();
      const description = this.description();
      if (title && description) {
        this.seo.apply({ title, description, path: '/' });
      }
    });
  }
}
