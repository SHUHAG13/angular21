import {  effect, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  isDarkMode = signal<boolean>(false);

  
  constructor() {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
      {
        this.isDarkMode.set(true);
      }
effect(() => {
  if (this.isDarkMode()) {
    document.documentElement.setAttribute('data-bs-theme', 'dark');
  } else {
    document.documentElement.setAttribute('data-bs-theme', 'light');
  }
});

    }
  }
  toggleTheme() {
    this.isDarkMode.update(value => !value);
  }
}
