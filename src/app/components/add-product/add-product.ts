import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { productService } from '../../services/product';
import { IProduct } from '../../models/iproduct';

@Component({
  selector: 'app-add-product',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css',
})
export class AddProduct implements OnInit {

  productForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private productService: productService,
  ) {}

  ngOnInit(): void {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      price: [0, [Validators.required, Validators.min(0)]],
      category: ['Electronics', Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]],
      description: [],
      imageurl: [],
    });
  }
  cancel(): void {
    this.productForm.reset({
      name: '',
      price: 0,
      category: 'Electronics',
      quantity: 1,
    });

    console.log('Form cleared!');
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      const newId = Math.floor(Math.random() * 1000);
      let product: IProduct = {
        id: newId,
        name: this.productForm.get('name')?.value,
        quantity: this.productForm.get('quantity')?.value,
        price: this.productForm.get('price')?.value,
        date: '17/03/2026',
        categoryId: 1,
      };
      console.log('Form Submitted!', product);
      this.productService.addProduct(product).subscribe();
      this.cancel();
    }
  }
}
