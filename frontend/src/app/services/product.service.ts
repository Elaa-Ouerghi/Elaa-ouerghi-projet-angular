import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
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

  create(product: Omit<Product, 'id'>) {
    return this.http.post<Product>(this.apiUrl, product).pipe(
      tap(created => this.products.update(list => [...list, created]))
    );
  }

  update(id: number, changes: Partial<Product>) {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, changes).pipe(
      tap(updated => this.products.update(list => list.map(p => (p.id === id ? updated : p))))
    );
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.products.update(list => list.filter(p => p.id !== id)))
    );
  }
}