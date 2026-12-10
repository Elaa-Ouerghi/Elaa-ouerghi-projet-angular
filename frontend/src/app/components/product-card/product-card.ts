import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../models/product.model';
import { TndPipe } from '../../pipes/tnd-pipe';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
  imports: [TndPipe]
})
export class ProductCard {
  @Input() product!: Product;                       // data coming IN from the parent
  @Output() selected = new EventEmitter<number>();  // event going OUT to the parent
}