import { Routes } from '@angular/router';
import { Catalogue } from './pages/catalogue/catalogue';
import { ProductDetail } from './pages/product-detail/product-detail';

export const routes: Routes = [
  { path: 'catalogue', component: Catalogue },
  { path: 'products/:id', component: ProductDetail },
  { path: '', redirectTo: 'catalogue', pathMatch: 'full' },
];