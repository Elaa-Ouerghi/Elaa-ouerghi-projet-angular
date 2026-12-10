import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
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
  private productService = inject(ProductService);

  product = signal<Product | null>(null);
  notFound = signal(false);

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id')); // route parameter
    this.productService.getById(id).subscribe({
      next: p => this.product.set(p),
      error: () => this.notFound.set(true),
    });
  }
}
