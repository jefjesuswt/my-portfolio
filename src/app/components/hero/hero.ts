import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../services/language.service';

const text = {
  es: {
    role: 'Systems Engineer · .NET, Angular y Go',
    about:
      'Ingeniero de Sistemas (2026). Desarrollo y mantengo productos web empresariales en iGemas y, en mi tiempo libre, hago proyectos open source.',
    location: 'Puerto La Cruz, Venezuela',
  },
  en: {
    role: 'Systems Engineer · .NET, Angular and Go',
    about:
      'Systems Engineer (2026). I build and maintain enterprise web products at iGemas and, in my spare time, work on open source projects.',
    location: 'Puerto La Cruz, Venezuela',
  },
};

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="pt-16 pb-10 md:pt-24 animate-fade-up">
      <div>
        <div class="space-y-5 font-mono text-sm">
          <div>
            <p class="text-zinc-500"><span class="text-emerald-400">$</span> whoami</p>
            <h1 class="mt-2 text-3xl font-bold tracking-tight text-zinc-50 md:text-5xl">
              Jeffrey Jimenez
            </h1>
            <p class="mt-2 text-emerald-400 lang-text" [class.lang-text-fading]="isChanging()">
              {{ t().role }}
            </p>
          </div>

          <div>
            <p class="text-zinc-500"><span class="text-emerald-400">$</span> cat about.txt</p>
            <p
              class="mt-2 max-w-2xl font-sans text-base leading-relaxed text-zinc-400 lang-text"
              [class.lang-text-fading]="isChanging()"
            >
              {{ t().about }}
            </p>
            <p class="mt-2 text-xs text-zinc-500">◉ {{ t().location }}</p>
          </div>

          <p class="text-zinc-500">
            <span class="text-emerald-400">$</span>
            <span class="cursor-blink ml-1 inline-block h-4 w-2 translate-y-0.5 bg-emerald-400"></span>
          </p>
        </div>
      </div>

      <div class="mt-6 flex flex-wrap items-center gap-3 font-mono text-sm">
        <a
          href="https://github.com/jefjesuswt"
          target="_blank"
          rel="noopener"
          class="rounded-md bg-emerald-400 px-4 py-2 font-medium text-zinc-950 transition-colors hover:bg-emerald-300"
        >
          github
        </a>
        <a
          href="mailto:jefjesuswt@gmail.com"
          class="rounded-md border border-zinc-700 px-4 py-2 text-zinc-300 transition-colors hover:border-emerald-400/60 hover:text-zinc-50"
        >
          email
        </a>
      </div>
    </section>
  `,
})
export class Hero {
  private langService = inject(LanguageService);
  isChanging = this.langService.isChanging;
  t = computed(() => text[this.langService.currentLang()]);
}
