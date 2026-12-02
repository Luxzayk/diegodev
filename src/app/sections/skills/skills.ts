import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import {
  SKILL_GROUP_IDS,
  SKILLS,
  type Skill,
  type SkillGroupId,
} from '../../core/data/skills.data';
import { TechIcon } from '../../shared/components/tech-icon/tech-icon';
import { RevealDirective } from '../../shared/directives/reveal.directive';

interface SkillGroupView {
  readonly id: SkillGroupId;
  readonly titleKey: string;
  readonly skills: readonly Skill[];
}

const GROUPS: readonly SkillGroupView[] = SKILL_GROUP_IDS.map((id) => ({
  id,
  titleKey: `skills.${id}`,
  skills: SKILLS.filter((skill) => skill.group === id),
}));

@Component({
  selector: 'app-skills',
  imports: [RevealDirective, TechIcon, TranslocoPipe],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  protected readonly groups = GROUPS;
}
