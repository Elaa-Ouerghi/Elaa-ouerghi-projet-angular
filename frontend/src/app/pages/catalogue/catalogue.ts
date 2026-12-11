import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { ProductCard } from '../../components/product-card/product-card';

@Component({
  selector: 'app-catalogue',
  imports: [ProductCard, RouterLink],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.scss',
})
export class Catalogue implements OnInit {
  private productService = inject(ProductService);
  private router = inject(Router);
  products = this.productService.products;

  ngOnInit() {
    this.productService.load();
  }

  openDetail(id: number) {
    this.router.navigate(['/products', id]);
  }
}