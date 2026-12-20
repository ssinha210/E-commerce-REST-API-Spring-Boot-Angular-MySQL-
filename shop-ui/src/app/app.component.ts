import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './core/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
      <div class="container">
        <a class="navbar-brand" routerLink="/products">🛍 Shop</a>
        <div class="ms-auto d-flex gap-2 align-items-center">
          <a class="btn btn-outline-light btn-sm" routerLink="/products" routerLinkActive="active">Products</a>
          @if (auth.isLoggedIn()) {
            <a class="btn btn-outline-light btn-sm" routerLink="/cart" routerLinkActive="active">Cart</a>
            <a class="btn btn-outline-light btn-sm" routerLink="/orders" routerLinkActive="active">Orders</a>
          }
          @if (auth.isAdmin()) {
            <a class="btn btn-warning btn-sm" routerLink="/admin/products" routerLinkActive="active">Admin</a>
          }
          @if (auth.isLoggedIn()) {
            <span class="text-light small">{{ auth.user()?.fullName }} ({{ auth.user()?.role }})</span>
            <button class="btn btn-outline-light btn-sm" (click)="auth.logout()">Logout</button>
          } @else {
            <a class="btn btn-primary btn-sm" routerLink="/login">Login</a>
            <a class="btn btn-light btn-sm" routerLink="/register">Register</a>
          }
        </div>
      </div>
    </nav>
    <div class="container">
      <router-outlet />
    </div>
  `
})
export class AppComponent {
  constructor(public auth: AuthService) {}
}
