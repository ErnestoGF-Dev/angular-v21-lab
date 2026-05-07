import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'characters',
    renderMode: RenderMode.Server,
  },
  {
      path: '**',
      renderMode: RenderMode.Prerender,
    }
];
