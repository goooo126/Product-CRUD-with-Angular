import { Routes } from '@angular/router';
import { TaskList } from './components/task-list/task-list';
import { ProductCard } from './components/product-card/product-card';
import { ProductDetailsComponent } from './components/product-details-component/product-details-component';
import { App } from './app';
import { AddProduct } from './components/add-product/add-product';
import { Login } from './components/login/login';
import { authGuardGuard } from './guards/auth-guard-guard';
import { EditProduct } from './components/edit-product/edit-product';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: TaskList },
  { path: 'products/:id', component: ProductDetailsComponent },
  { path: 'add-product', component: AddProduct, canActivate: [authGuardGuard] },
  { path: 'login', component: Login },
  { path: 'products/:id/edit', component: EditProduct },
];
