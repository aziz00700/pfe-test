import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TiersRoutingModule } from './tiers-routing.module';
import { TiersListComponent } from './components/tiers-list/tiers-list.component';
import { TiersFormComponent } from './components/tiers-form/tiers-form.component';

@NgModule({
  declarations: [TiersListComponent, TiersFormComponent],
  imports: [CommonModule, ReactiveFormsModule, RouterModule, TiersRoutingModule],
})
export class TiersModule {}
