import { Component, effect, inject, PLATFORM_ID, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StateManager } from '../services/state/state-manager';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('hola');

  state = inject(StateManager);
  private plataformId = inject(PLATFORM_ID);

  constructor() {
    effect(() => {
      const mode = this.state.theme();
      if(isPlatformBrowser(this.plataformId)) {
        const htmlElement = document.documentElement;
        if (mode === 'dark') {
          htmlElement.classList.add('dark');
        } else {
          htmlElement.classList.remove('dark');
        }
      }
    });
  }
  
}
