import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { TndPipe } from '../../pipes/tnd-pipe';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, TndPipe],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);

  product = signal<Product | null>(null);
  notFound = signal(false);

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getById(id).subscribe({
      next: p => this.product.set(p),
      error: () => this.notFound.set(true),
    });
  }

  remove() {
    const p = this.product();
    if (p && confirm('Supprimer ce produit ?')) {
      this.productService.delete(p.id).subscribe(() => this.router.navigate(['/catalogue']));
    }
  }
}