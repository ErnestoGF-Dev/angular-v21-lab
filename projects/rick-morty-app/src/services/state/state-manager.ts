import { isPlatformBrowser } from '@angular/common';
import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

interface AppState {
  user:{name:string; role:string} | null;
  favorites: any[];
  theme: 'light' | 'dark';
}

@Injectable({
  providedIn: 'root',
})
export class StateManager {
  private _state = signal<AppState>({
    user: {name: 'Ernesto', role: 'Admin'},
    favorites: [],
    theme: 'dark',
  });

  readonly user = computed(() => this._state().user);
  readonly favorites = computed(() => this._state().favorites);
  readonly theme = computed(() => this._state().theme);

  readonly favoritiesCount = computed(() => this._state().favorites.length);
  readonly isLoggedIn = computed(() => !!this._state().user);

  private plataformId = inject(PLATFORM_ID);

  constructor() {
    this.loadFavorites();
  }

  toggleTheme() {
    const correntTheme = this._state();
    this._state.set({
      ...correntTheme,
      theme: correntTheme.theme === 'light' ? 'dark': 'light'
    })
  }

  private patchState(partialState: Partial<AppState>) {
    this._state.set({
      ...this._state(),
      ...partialState,
    });
  }

  addFavorite(item: any) {
    if(isPlatformBrowser(this.plataformId)){
      const favorites = [...this._state().favorites, item]
      localStorage.setItem('favorites', JSON.stringify(favorites));
      this.patchState({favorites})
    }
  }

  addFavorities(favorites: any[]) {
    if(isPlatformBrowser(this.plataformId)){
      this.patchState({favorites});
    }
  }

  removeFavorite(item: any) {
    if(isPlatformBrowser(this.plataformId)){
      const favorites = this._state().favorites.filter(fav => fav !== item);
      localStorage.setItem('favorites', JSON.stringify(favorites));
      this.patchState({favorites});
    }
  }

    loadFavorites() {
    if(isPlatformBrowser(this.plataformId)){
      const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
      if(favs && favs.length > 0){
        this.addFavorities(favs);
      }
    }
  }

  logout() {
    this.patchState({user: null})
  }
}
