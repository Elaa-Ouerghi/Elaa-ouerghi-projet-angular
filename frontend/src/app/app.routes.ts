import { Routes } from '@angular/router';
import { Catalogue } from './pages/catalogue/catalogue';
import { ProductDetail } from './pages/product-detail/product-detail';
import { ProductForm } from './pages/product-form/product-form';

export const routes: Routes = [
  { path: 'catalogue', component: Catalogue },
  { path: 'products/new', component: ProductForm },
  { path: 'products/:id/edit', component: ProductForm },
  { path: 'products/:id', component: ProductDetail },
  { path: '', redirectTo: 'catalogue', pathMatch: 'full' },
];