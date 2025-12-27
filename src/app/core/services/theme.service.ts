import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly STORAGE_KEY = 'aurora_theme';

  // Signal for reactive theme state
  isDarkMode = signal(false);

  constructor() {
    this.loadTheme();

    // Effect to apply theme changes
    effect(() => {
      const isDark = this.isDarkMode();
      this.applyTheme(isDark);
    });
  }

  toggleTheme(): void {
    this.isDarkMode.update(value => !value);
    this.saveTheme();
  }

  setTheme(isDark: boolean): void {
    this.isDarkMode.set(isDark);
    this.saveTheme();
  }

  private loadTheme(): void {
    const stored = localStorage.getItem(this.STORAGE_KEY);

    if (stored !== null) {
      this.isDarkMode.set(stored === 'dark');
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.isDarkMode.set(prefersDark);
    }
  }

  private saveTheme(): void {
    const theme = this.isDarkMode() ? 'dark' : 'light';
    localStorage.setItem(this.STORAGE_KEY, theme);
  }

  private applyTheme(isDark: boolean): void {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }
}
