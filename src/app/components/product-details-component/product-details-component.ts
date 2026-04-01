import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { productService } from '../../services/product';
import { IProduct } from '../../models/iproduct';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-product-details-component',
  imports: [],
  templateUrl: './product-details-component.html',
  styleUrl: './product-details-component.css',
})
export class ProductDetailsComponent implements OnInit {
  product?: IProduct;

  constructor(
    private activateRoute: ActivatedRoute,
    private router: Router,
    private productService: productService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.activateRoute.paramMap.subscribe((param) => {
      const id = Number(param.get('id'));
      this.productService.getProductById(id).subscribe((data) => {
        this.product = data;
        this.cdr.detectChanges();
      });
    });
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }

  onBuy(id?: number): void {
    if (this.product!.quantity > 0) {
      this.product!.quantity -= 1;
      this.productService.buy(id!, this.product!.quantity).subscribe();
    }
  }

  getCaterogy(id: number) {
    let cateory: String;
    this.productService.getCategoryById(id).subscribe((data) => (cateory = data.name));
    return cateory!;
  }
}
