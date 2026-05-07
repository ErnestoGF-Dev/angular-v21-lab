import { Component, input, computed, inject } from '@angular/core';
import { Character } from '../riackmorty-component/riackmorty-component';
import { StateManager } from '../../services/state/state-manager';
// Importa la interfaz que definimos anteriormente (ajusta la ruta si es necesario)
// Importa tu StateManager

@Component({
  selector: 'app-character-card',
  standalone: true,
  // Aquí pegamos el HTML con Tailwind que vimos anteriormente
  template: `
    <!-- El contenedor principal usa clases dinámicas basadas en el Signal de Favoritos -->
    <div 
      class="group relative overflow-hidden rounded-xl border bg-white shadow-md transition-all hover:shadow-xl dark:bg-slate-900"
      [class.border-yellow-400]="isFavorite()"
    >
      
      <!-- Imagen con Carga Diferida (@defer) nativa de Angular 21 -->
      <div class="aspect-square w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
        @defer (on viewport) {
          <img 
            [src]="character().image" 
            [alt]="character().name"
            class="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        } @placeholder {
          <div class="flex h-full items-center justify-center">
            <span class="text-slate-400 text-sm">Cargando imagen...</span>
          </div>
        }
      </div>

      <!-- Contenido -->
      <div class="p-4">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-bold text-slate-800 dark:text-white truncate">
            {{ character().name }}
          </h3>
          
          <!-- Botón de Favorito: Uso de Action Signals hacia el StateManager -->
          <button 
            (click)="toggleFavorite()"
            class="rounded-full p-2 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
            [class.text-yellow-500]="isFavorite()"
            [class.text-slate-300]="!isFavorite()"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" class="h-6 w-6">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
            </svg>
          </button>
        </div>

        <!-- Tags con Control de Flujo Nuevo -->
        <div class="mt-2 flex gap-2">
          <span 
            class="inline-block rounded px-2 py-1 text-xs font-semibold"
            [class]="statusColor()"
          >
            {{ character().status }}
          </span>
          <span class="bg-slate-100 text-slate-600 rounded px-2 py-1 text-xs dark:bg-slate-800 dark:text-slate-400">
            {{ character().species }}
          </span>
        </div>
      </div>
    </div>
  `
})
export class CharacterCardComponent {
  // Inyectamos el StateManager (Fuente única de la verdad)
  private state = inject(StateManager);

  // 1. SIGNAL INPUT: La pieza clave. Recibe UN solo personaje del padre.
  // Es 'required', por lo que el padre debe pasar [character]="item" obligatoriamente.
  character = input.required<Character>();

  // 2. COMPUTED SIGNAL: Lógica derivada para el color del status.
  // Reacciona automáticamente si el objeto 'character' cambiara.
  statusColor = computed(() => {
    const status = this.character().status;
    if (status === 'Alive') return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
    if (status === 'Dead') return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
    return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
  });

  // 3. COMPUTED SIGNAL: Conexión con el Estado Global.
  // Comprueba si el ID de este personaje está en la lista de favoritos del StateManager.
  isFavorite = computed(() => 
    this.state.favorites().some(fav => fav.id === this.character().id)
  );

  // 4. MÉTODO DE ACCIÓN: Modifica el estado global.
  toggleFavorite() {
    if (this.isFavorite()) {
        this.state.removeFavorite(this.character()); 
    } else {
        this.state.addFavorite(this.character());
    }
  }
}