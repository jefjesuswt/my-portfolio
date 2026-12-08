import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { aboutMeData } from '../../data/about-me/about-me.data';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'about-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about-me-page.html',
})
export class AboutMePage {
  private langService = inject(LanguageService);
  lang = this.langService.currentLang;
  isChanging = this.langService.isChanging;

  content = computed(() => aboutMeData[this.lang()]);
}
