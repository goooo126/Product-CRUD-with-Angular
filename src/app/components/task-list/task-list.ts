import { Component, OnInit, signal, computed } from '@angular/core';
import { ICaterogy } from '../../models/icaterogy';
import { IProduct } from '../../models/iproduct';
import { FormsModule } from '@angular/forms';
import { ProductCard } from '../product-card/product-card';
import { productService } from '../../services/product';

@Component({
  selector: 'app-task-list',
  standalone: true, 
  imports: [FormsModule, ProductCard],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList implements OnInit {
  categories?: ICaterogy[];
  
  products = signal<IProduct[]>([]);
  selectedCategory = signal<string>('all');

  filteredProducts = computed(() => {
    const currentProducts = this.products();
    const category = this.selectedCategory();

    if (category === 'all' || !category) {
      return currentProducts;
    }

    const categoryIdNum = Number(category);
    return currentProducts.filter((p) => p.categoryId === categoryIdNum);
  });

  constructor(private _productService: productService) {}

  ngOnInit() {
    this._productService.getAllProducts().subscribe((data: IProduct[]) => {
      this.products.set(data);
    });
  }

  buyProduct(id: number) {
    this.products.update(prevProducts => 
      prevProducts.map(p => 
        p.id === id && p.quantity > 0 
          ? { ...p, quantity: p.quantity - 1 } 
          : p
      )
    );

    const product = this.products().find(p => p.id === id);
    if (product) {
      this._productService.buy(id, product.quantity).subscribe();
    }
  }

  deleteProduct(id: number) {
    this._productService.deleteProduct(id).subscribe(() => {
      this.products.update(prev => prev.filter(p => p.id !== id));
    });
  }

  onCategoryChange(newCategory: string) {
    this.selectedCategory.set(newCategory);
  }
}