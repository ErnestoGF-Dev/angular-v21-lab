import { httpResource } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Rickandmortyapi {
  query = signal('');
  character = httpResource(() => `https://rickandmortyapi.com/api/character/?name=${this.query()}`);
}
