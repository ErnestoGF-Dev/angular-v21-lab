import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'characters',
        loadComponent: () => import('./../components/riackmorty-component/riackmorty-component').then(m => m.RiackmortyComponent)
    }, 
    {
        path: '',
        redirectTo: 'characters',
        pathMatch: 'full'
    },
    {
        path: '**',
        redirectTo: 'characters'
    }
];
