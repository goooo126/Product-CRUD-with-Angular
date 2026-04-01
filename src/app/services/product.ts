import { Injectable } from '@angular/core';
import { IProduct } from '../models/iproduct';
import { ICaterogy } from '../models/icaterogy';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class productService {
  private baseUrl = 'http://localhost:3000/';

  constructor(private http: HttpClient) {}

  getAllProducts(): Observable<IProduct[]> {
    return this.http.get<IProduct[]>(this.baseUrl + 'products');
  }

  getAllCategories(): Observable<ICaterogy[]> {
    return this.http.get<ICaterogy[]>(this.baseUrl + 'caterogries');
  }

  getProductById(id: number): Observable<IProduct> {
    return this.http.get<IProduct>(this.baseUrl + `products/${id}`);
  }

  getCategoryById(id: number): Observable<ICaterogy> {
    return this.http.get<ICaterogy>(this.baseUrl + `caterogries/${id}`);
  }

  buy(id: number, newQty: number): Observable<IProduct> {
    const url = `${this.baseUrl}products/${id}`;
    const body = { quantity: newQty };
    return this.http.patch<IProduct>(url, body);
  }

  updateProduct(id: number, newProduct:any) {
    const url = `${this.baseUrl}products/${id}`;
    const body = {
      id: id,
      name: newProduct.name,
      price: newProduct.price,
      categoryId: newProduct.categoryId,
    };

    return this.http.patch<IProduct>(url, body);
  }

  deleteProduct(id: number): Observable<void> {
    const url = `${this.baseUrl}products/${id}`;
    return this.http.delete<void>(url);
  }

  addProduct(newProduct: IProduct): Observable<IProduct> {
    const url = `${this.baseUrl}products`;
    return this.http.post<IProduct>(url, newProduct);
  }
}
