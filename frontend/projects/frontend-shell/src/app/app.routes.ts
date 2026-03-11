import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'tiers',
        pathMatch: 'full'
    },
    {
        path: 'tiers',
        loadComponent: () => loadRemoteModule('frontend-tiers', './Component').then((m) => m.AppComponent)
    },
    {
        path: 'contacts',
        loadComponent: () => loadRemoteModule('frontend-contact', './Component').then((m) => m.AppComponent)
    }
];
