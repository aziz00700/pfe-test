import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TiersListComponent } from './components/tiers-list/tiers-list.component';
import { TiersFormComponent } from './components/tiers-form/tiers-form.component';

const routes: Routes = [
  { path: '', component: TiersListComponent },
  { path: 'add', component: TiersFormComponent },
  { path: 'edit/:id', component: TiersFormComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TiersRoutingModule {}
