import { Routes } from '@angular/router';
import { ComponentDetailComponent } from './pages/component-detail/component-detail.component';
import { ComponentListComponent } from './pages/component-list/component-list.component';

export const routes: Routes = [
  { path: 'meals', component: ComponentListComponent },
  { path: 'meals/:id', component: ComponentDetailComponent },
  { path: '', redirectTo: 'meals', pathMatch: 'full' },
  { path: '**', redirectTo: 'meals' },
];
