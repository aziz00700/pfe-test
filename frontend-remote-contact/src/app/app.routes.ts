import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'tiers', pathMatch: 'full' },
  {
    path: 'tiers',
    loadChildren: () =>
      import('./tiers.module').then((m) => m.TiersModule),
  },
];
