import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import {
  siAngular,
  siClaude,
  siCss,
  siCursor,
  siDocker,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMysql,
  siPostgresql,
  siReact,
  siRender,
  siSpringboot,
  siTailwindcss,
  siTypescript,
  siVercel,
} from 'simple-icons';

/**
 * simple-icons 16 no exporta siJava, ni SQL Server, AWS, Codex o Antigravity.
 * Java usa un trazo local. El resto, un monograma de dos letras.
 */
const JAVA_PATH =
  'M6.2 5.5h8.8v1.5H6.2V5.5zm0 2.7h8.8v5.2c0 2.65-1.97 4.6-4.4 4.6s-4.4-1.95-4.4-4.6V8.2zm8.8 1.5h2.35c1.15 0 2 .8 2 1.85s-.85 1.85-2 1.85h-2.35V9.7z';

const ICONS: Readonly<Record<string, string>> = {
  angular: siAngular.path,
  react: siReact.path,
  typescript: siTypescript.path,
  javascript: siJavascript.path,
  html5: siHtml5.path,
  css: siCss.path,
  tailwindcss: siTailwindcss.path,
  java: JAVA_PATH,
  springboot: siSpringboot.path,
  postgresql: siPostgresql.path,
  mysql: siMysql.path,
  docker: siDocker.path,
  git: siGit.path,
  github: siGithub.path,
  vercel: siVercel.path,
  render: siRender.path,
  cursor: siCursor.path,
  claude: siClaude.path,
};

const MARKS: Readonly<Record<string, string>> = {
  sqlserver: 'SS',
  aws: 'AW',
  codex: 'CX',
  antigravity: 'AG',
};

@Component({
  selector: 'app-tech-icon',
  templateUrl: './tech-icon.html',
  styleUrl: './tech-icon.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-empty]': '!path() && !mark()',
    'aria-hidden': 'true',
  },
})
export class TechIcon {
  /** Slug verificado en simple-icons, `java`, o un monograma local. */
  readonly name = input.required<string>();

  protected readonly path = computed(() => ICONS[this.name()] ?? '');
  protected readonly mark = computed(() => (this.path() ? '' : (MARKS[this.name()] ?? '')));
}
