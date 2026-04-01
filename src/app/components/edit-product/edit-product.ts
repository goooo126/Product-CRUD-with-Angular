import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { productService } from '../../services/product';
import { Form, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { validate } from '@angular/forms/signals';
import { IProduct } from '../../models/iproduct';

@Component({
  selector: 'app-edit-product',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './edit-product.html',
  styleUrl: './edit-product.css',
})
export class EditProduct implements OnInit {
  updateProductForm!: FormGroup;

  constructor(
    private activeRoute: ActivatedRoute,
    private router: Router,
    private productService: productService,
    private fb: FormBuilder,
  ) {}

  ngOnInit(): void {
    this.updateProductForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      price: [0, [Validators.required, Validators.min(0)]],
      category: [Validators.required],
      description: ['', [Validators.required, Validators.minLength(3)]],
    });

    this.activeRoute.paramMap.subscribe((param) => {
      const id = Number(param.get('id'));
      this.productService.getProductById(id).subscribe((product) => {
        this.productService.getAllCategories().subscribe((categoryes) => {
          const cateroy = categoryes[product.categoryId];
          const newProduct = {
            id: id,
            name: product.name,
            price: product.price,
            category: cateroy,
          };
          this.updateProductForm.patchValue(newProduct);
        });
      });
    });
  }
  onSubmit() {
    if (this.updateProductForm.valid) {
      this.activeRoute.paramMap.subscribe((param) => {
        const id = Number(param.get('id'));
        const product = {
          id: id,
          name: this.updateProductForm.get('name')?.value,
          price: this.updateProductForm.get('price')?.value,
        };
        this.productService.updateProduct(id, product).subscribe();
        this.router.navigate(['/products']);
      });
    }
  }

  cancel() {
    this.updateProductForm.reset({
      name: '',
      price: 0,
      category: 'Electronics',
      description: '',
    });

    this.router.navigate(['/products']);
  }
}
