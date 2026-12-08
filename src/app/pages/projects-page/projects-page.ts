import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProjectCard } from '../../components/project-card/project-card';
import { openSourceProjects, workProjects } from '../../data/projects.data';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-projects-page',
  imports: [ProjectCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="pt-16 pb-10 md:pt-24 animate-fade-up">
      <h1 class="font-mono text-2xl font-bold text-zinc-50 md:text-3xl">
        <span class="text-emerald-400">$</span> ls -l ~/{{ lang() === 'es' ? 'proyectos' : 'projects' }}
      </h1>

      <h2 class="mt-12 font-mono text-sm text-zinc-500">
        <span class="text-emerald-400">#</span> {{ lang() === 'es' ? 'trabajo' : 'work' }}
      </h2>
      <div class="mt-4 grid gap-4 md:grid-cols-2">
        @for (project of work; track project.id) {
          <project-card [project]="project" [lang]="lang()" detailed />
        }
      </div>

      <h2 class="mt-12 font-mono text-sm text-zinc-500">
        <span class="text-emerald-400">#</span> open source
      </h2>
      <div class="mt-4 grid gap-4 md:grid-cols-2">
        @for (project of oss; track project.id) {
          <project-card [project]="project" [lang]="lang()" detailed />
        }
      </div>
    </div>
  `,
})
export class ProjectsPage {
  lang = inject(LanguageService).currentLang;
  work = workProjects;
  oss = openSourceProjects;
}
