import { httpResource } from '@angular/common/http';
import { Component, computed, effect, inject, input, PLATFORM_ID, signal } from '@angular/core';
import { StateManager } from '../../services/state/state-manager';
import { CharacterCardComponent } from '../character-card/character-card';
import { ActivatedRoute, Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

interface ApiResponse {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Character[];
}

export interface Character {
  id: number;
  name: string;
  status: 'Alive' | 'Dead' | 'unknown'; // Tipado estricto para lógica de colores
  species: string;
  type: string;
  gender: string;
  origin: LocationRef;
  location: LocationRef;
  image: string;
  episode: string[];
  url: string;
  created: string;
}

interface LocationRef {
  name: string;
  url: string;
}

@Component({
  selector: 'app-riackmorty-component',
  imports: [CharacterCardComponent],
  templateUrl: './riackmorty-component.html',
  styleUrl: './riackmorty-component.css',
})
export class RiackmortyComponent {
  state = inject(StateManager);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private plataformId = inject(PLATFORM_ID);

  currentPage = signal(Number(this.route.snapshot.queryParamMap.get('page')) || 1);
  query = signal(this.route.snapshot.queryParamMap.get('name') || '');

  isFilterFavorite = signal(false);

  charactersResource = httpResource<ApiResponse>(() => {
    return `https://rickandmortyapi.com/api/character/?name=${this.query()}&page=${this.currentPage()}`;
  });

  totalPages = signal<number>(this.charactersResource.value()?.info?.pages || 0);

  constructor() {
    effect(() => {
    this.setTotalPages();
    const page = this.currentPage();
    const query = this.query();

    if (isPlatformBrowser(this.plataformId)) {
      setTimeout(() => {
        this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { 
        page: page > 1 ? page : null, 
        name: query || null, 
      },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });

      window.scrollTo({ top: 0, behavior: 'smooth' });

    }, 0);
    }
    });
  }

  updateSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.query.set(value);
    this.currentPage.set(1);
  }

  updateFilterFavorite(isFavorite: boolean) {
    if (isFavorite){
      this.state.loadFavorites();
    }
    this.isFilterFavorite.set(isFavorite);
  }

  setTotalPages(){
    if(this.isFilterFavorite()){
      this.totalPages.set(Math.ceil(this.state.favorites().length / 20));
    } else {
      this.totalPages.set(this.charactersResource.value()?.info?.pages || 0);
    }
  }

  paginatedFavorites = computed(() => {
    const i = (this.currentPage() - 1) * 20;
    return this.state.favorites().slice(i, i + 20);
  });

  goToPage(page: number) {
    this.currentPage.set(page);
  }
}
