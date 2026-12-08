import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Lang, Project } from '../../data/projects.data';

@Component({
  selector: 'project-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class:
      'group flex flex-col rounded-lg border border-zinc-800 bg-zinc-900/40 p-5 transition-colors hover:border-emerald-400/40',
  },
  template: `
    <header class="flex items-baseline justify-between gap-3 font-mono">
      <h3 class="text-base font-medium text-zinc-100">
        <span class="text-emerald-400/70">./</span>{{ project().name }}
      </h3>
      @if (project().isPrivate) {
        <span class="rounded border border-zinc-700 px-1.5 text-[11px] text-zinc-500">
          {{ lang() === 'es' ? 'privado' : 'private' }}
        </span>
      } @else if (project().stars) {
        <span class="text-xs text-zinc-500">★ {{ project().stars }}</span>
      }
    </header>

    @if (project().role; as role) {
      <p class="mt-1 font-mono text-xs text-zinc-500">{{ role[lang()] }}</p>
    }

    <p class="mt-3 text-sm leading-relaxed text-zinc-400">{{ project().description[lang()] }}</p>

    @if (detailed() && project().features; as features) {
      <ul class="mt-4 space-y-1.5 text-sm text-zinc-400">
        @for (feature of features[lang()]; track feature) {
          <li class="flex gap-2">
            <span class="font-mono text-emerald-400/70" aria-hidden="true">›</span>
            <span>{{ feature }}</span>
          </li>
        }
      </ul>
    }

    <p class="mt-4 font-mono text-xs text-zinc-500">{{ project().tech.join(' · ') }}</p>

    <div class="mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-4 font-mono text-xs">
      @if (project().url; as url) {
        <a [href]="url" target="_blank" rel="noopener" class="text-emerald-400 hover:underline">
          ↗ {{ shortUrl() }}
        </a>
      }
      @if (project().repoUrl; as repo) {
        <a [href]="repo" target="_blank" rel="noopener" class="text-emerald-400 hover:underline">
          ↗ github
        </a>
      }
    </div>
  `,
})
export class ProjectCard {
  project = input.required<Project>();
  lang = input.required<Lang>();
  detailed = input(false, { transform: booleanAttribute });

  shortUrl = computed(() => this.project().url?.replace(/^https?:\/\//, '').replace(/\/$/, ''));
}
