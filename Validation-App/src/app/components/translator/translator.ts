import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-translator',
  standalone: true,
  templateUrl: './translator.html',
  imports: [CommonModule, FormsModule]
})
export class TranslatorComponent {
  languages = [
    { code: 'en', label: 'English' },
    { code: 'fr', label: 'Français' },
    { code: 'de', label: 'Deutsch' },
    { code: 'es', label: 'Español' },
    { code: 'ja', label: '日本語' }
  ];

  selectedLang = 'en';

  changeLanguage(lang: string) {
    this.selectedLang = lang;
  }
}