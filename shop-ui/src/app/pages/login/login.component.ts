import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  template: `
    <div class="row justify-content-center">
      <div class="col-md-5">
        <div class="card p-4">
          <h4 class="mb-3">Login</h4>
          @if (error) { <div class="alert alert-danger py-2">{{ error }}</div> }
          <form (ngSubmit)="submit()">
            <div class="mb-3">
              <label class="form-label">Email</label>
              <input class="form-control" type="email" [(ngModel)]="email" name="email" required />
            </div>
            <div class="mb-3">
              <label class="form-label">Password</label>
              <input class="form-control" type="password" [(ngModel)]="password" name="password" required />
            </div>
            <button class="btn btn-primary w-100" [disabled]="busy">
              {{ busy ? 'Signing in…' : 'Sign in' }}
            </button>
          </form>
          <div class="text-center mt-3 small">
            No account? <a routerLink="/register">Register</a>
          </div>
          
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  email = '';
  password = '';
  busy = false;
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.busy = true;
    this.error = '';
    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: () => this.router.navigateByUrl('/products'),
      error: err => {
        this.error = err?.error?.message || 'Login failed';
        this.busy = false;
      }
    });
  }
}
