import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Hero } from '../../components/hero/hero';
import { ProjectCard } from '../../components/project-card/project-card';
import { openSourceProjects, workProjects } from '../../data/projects.data';
import { AnimateOnScrollDirective } from '../../directives/animate-on-scroll.directive';
import { LanguageService } from '../../services/language.service';

const stack: { key: string; items: string }[] = [
  { key: 'backend', items: 'C#, .NET, ASP.NET Core, Entity Framework Core, NestJS, Node.js, Go' },
  { key: 'frontend', items: 'Angular, TypeScript, RxJS, Tailwind CSS, SSR' },
  { key: 'mobile', items: 'Kotlin, Jetpack Compose, Kotlin Multiplatform' },
  { key: 'data', items: 'SQL Server, PostgreSQL, MongoDB, Redis, SQLite' },
  { key: 'devops', items: 'Linux, Podman, Docker, CI/CD, Netlify, Bun, Git' },
];

const text = {
  es: {
    work: 'Productos en los que trabajo en iGemas y proyectos para clientes. Código privado; los enlaces llevan a la página pública.',
    oss: 'Proyectos personales, con el código en GitHub.',
    details: 'ver detalles',
    contact: '¿Hablamos? Respondo por email.',
  },
  en: {
    work: 'Products I work on at iGemas and client projects. Private code; links go to the public page.',
    oss: 'Personal projects, with the code on GitHub.',
    details: 'see details',
    contact: "Let's talk. I answer by email.",
  },
};

@Component({
  selector: 'landing-page',
  imports: [Hero, ProjectCard, RouterLink, AnimateOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero />

    <section id="work" class="py-10" animateOnScroll="fade-up">
      <h2 class="font-mono text-sm text-zinc-500"><span class="text-emerald-400">$</span> ls ~/work</h2>
      <p class="mt-2 text-sm text-zinc-400 lang-text" [class.lang-text-fading]="isChanging()">
        {{ t().work }}
      </p>
      <div class="mt-6 grid gap-4 md:grid-cols-2">
        @for (project of work; track project.id) {
          <project-card [project]="project" [lang]="lang()" />
        }
      </div>
    </section>

    <section id="open-source" class="py-10" animateOnScroll="fade-up">
      <h2 class="font-mono text-sm text-zinc-500">
        <span class="text-emerald-400">$</span> ls ~/open-source
      </h2>
      <p class="mt-2 text-sm text-zinc-400 lang-text" [class.lang-text-fading]="isChanging()">
        {{ t().oss }}
      </p>
      <div class="mt-6 grid gap-4 md:grid-cols-2">
        @for (project of oss; track project.id) {
          <project-card [project]="project" [lang]="lang()" />
        }
      </div>
      <a routerLink="/projects" class="mt-6 inline-block font-mono text-sm text-emerald-400 hover:underline">
        → {{ t().details }}
      </a>
    </section>

    <section id="stack" class="py-10" animateOnScroll="fade-up">
      <h2 class="font-mono text-sm text-zinc-500">
        <span class="text-emerald-400">$</span> cat stack.toml
      </h2>
      <dl class="mt-6 space-y-2 rounded-lg border border-zinc-800 bg-zinc-900/40 p-5 font-mono text-sm">
        @for (row of stack; track row.key) {
          <div class="flex flex-col gap-1 md:flex-row md:gap-4">
            <dt class="w-24 shrink-0 text-emerald-400">[{{ row.key }}]</dt>
            <dd class="text-zinc-400">{{ row.items }}</dd>
          </div>
        }
      </dl>
    </section>

    <section id="contact" class="py-10" animateOnScroll="fade-up">
      <h2 class="font-mono text-sm text-zinc-500">
        <span class="text-emerald-400">$</span> ./contact.sh
      </h2>
      <p class="mt-4 text-lg text-zinc-300 lang-text" [class.lang-text-fading]="isChanging()">
        {{ t().contact }}
      </p>
      <div class="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
        <a href="mailto:jefjesuswt@gmail.com" class="text-emerald-400 hover:underline">jefjesuswt&#64;gmail.com</a>
        <a href="https://github.com/jefjesuswt" target="_blank" rel="noopener" class="text-emerald-400 hover:underline">
          github.com/jefjesuswt
        </a>
      </div>
    </section>
  `,
})
export class LandingPage {
  private langService = inject(LanguageService);
  lang = this.langService.currentLang;
  isChanging = this.langService.isChanging;
  t = computed(() => text[this.lang()]);

  work = workProjects;
  oss = openSourceProjects;
  stack = stack;
}
