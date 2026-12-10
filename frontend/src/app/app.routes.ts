import { Routes } from '@angular/router';
import { Catalogue } from './pages/catalogue/catalogue';

export const routes: Routes = [
  { path: 'catalogue', component: Catalogue },
  { path: '', redirectTo: 'catalogue', pathMatch: 'full' },
];