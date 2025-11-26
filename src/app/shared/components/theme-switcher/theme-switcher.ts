import { Component, signal } from '@angular/core';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-theme-switcher',
  standalone: true,
  templateUrl: './theme-switcher.html',
  imports: [TitleCasePipe],
  styleUrls: ['./theme-switcher.css'],
})
export class ThemeSwitcherComponent {
  themes = ['light', 'dark', 'abyss'];
  currentTheme = signal<string>(this.getCurrentTheme());

  private getCurrentTheme(): string {
    return document.documentElement.getAttribute('data-theme') ?? 'light';
  }

  setTheme(theme: string): void {
    document.documentElement.setAttribute('data-theme', theme);
    this.currentTheme.set(theme);
  }
}
