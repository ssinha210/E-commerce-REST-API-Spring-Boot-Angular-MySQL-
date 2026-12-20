import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { adminGuard } from './core/admin.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'products' },
  { path: 'login',    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./pages/register/register.component').then(m => m.RegisterComponent) },
  { path: 'products', loadComponent: () => import('./pages/products/products.component').then(m => m.ProductsComponent) },
  { path: 'cart',     canActivate: [authGuard],  loadComponent: () => import('./pages/cart/cart.component').then(m => m.CartComponent) },
  { path: 'orders',   canActivate: [authGuard],  loadComponent: () => import('./pages/orders/orders.component').then(m => m.OrdersComponent) },
  { path: 'admin/products', canActivate: [adminGuard], loadComponent: () => import('./pages/admin-products/admin-products.component').then(m => m.AdminProductsComponent) },
  { path: '**', redirectTo: 'products' }
];
