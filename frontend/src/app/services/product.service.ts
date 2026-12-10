import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/products';

  products = signal<Product[]>([]);

  load() {
    this.http.get<Product[]>(this.apiUrl).subscribe(list => this.products.set(list));
  }
    getById(id: number) {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }
}