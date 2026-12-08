import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Language, LanguageService } from '../../services/language.service';

const links = {
  es: [
    { path: '/', label: 'inicio' },
    { path: '/projects', label: 'proyectos' },
    { path: '/about-me', label: 'cv' },
  ],
  en: [
    { path: '/', label: 'home' },
    { path: '/projects', label: 'projects' },
    { path: '/about-me', label: 'resume' },
  ],
};

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './navbar.html',
})
export class Navbar {
  private langService = inject(LanguageService);
  lang = this.langService.currentLang;
  isChanging = this.langService.isChanging;
  links = computed(() => links[this.lang()]);

  setLang(newLang: Language) {
    this.langService.setLang(newLang);
  }
}
