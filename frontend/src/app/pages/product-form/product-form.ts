import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { positivePrice } from '../../validators/price.validator';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './product-form.html',
  styleUrl: './product-form.scss',
})
export class ProductForm implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);

  editId: number | null = null;

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    price: [0, [Validators.required, positivePrice]],
    artisanId: [1, [Validators.required]],
    imageURL: [''],
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editId = Number(id);
      this.productService.getById(this.editId).subscribe(p =>
        this.form.patchValue({
          title: p.title,
          price: p.price,
          artisanId: p.artisanId ?? 1,
          imageURL: p.imageURL ?? '',
        })
      );
    }
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    const request = this.editId
      ? this.productService.update(this.editId, value)
      : this.productService.create(value);

    request.subscribe({
      next: () => this.router.navigate(['/catalogue']),
      error: err => alert(err.error?.message ?? 'Erreur'),
    });
  }
}