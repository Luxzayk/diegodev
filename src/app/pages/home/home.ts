import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { translateSignal } from '@jsverse/transloco';
import { About } from '../../sections/about/about';
import { Contact } from '../../sections/contact/contact';
import { Experience } from '../../sections/experience/experience';
import { Hero } from '../../sections/hero/hero';
import { Projects } from '../../sections/projects/projects';
import { Skills } from '../../sections/skills/skills';

@Component({
  selector: 'app-home',
  imports: [Hero, About, Projects, Skills, Experience, Contact],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private readonly title = inject(Title);
  private readonly pageTitle = translateSignal('meta.homeTitle');

  constructor() {
    effect(() => {
      const value = this.pageTitle();
      if (value) {
        this.title.setTitle(value);
      }
    });
  }
}
