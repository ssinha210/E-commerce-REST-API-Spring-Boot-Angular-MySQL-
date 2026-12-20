import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  template: `
    <div class="row justify-content-center">
      <div class="col-md-5">
        <div class="card p-4">
          <h4 class="mb-3">Register</h4>
          @if (error) { <div class="alert alert-danger py-2">{{ error }}</div> }
          <form (ngSubmit)="submit()">
            <div class="mb-3">
              <label class="form-label">Full name</label>
              <input class="form-control" [(ngModel)]="fullName" name="fullName" required />
            </div>
            <div class="mb-3">
              <label class="form-label">Email</label>
              <input class="form-control" type="email" [(ngModel)]="email" name="email" required />
            </div>
            <div class="mb-3">
              <label class="form-label">Password (min 6)</label>
              <input class="form-control" type="password" [(ngModel)]="password" name="password" required minlength="6" />
            </div>
            <button class="btn btn-primary w-100" [disabled]="busy">
              {{ busy ? 'Creating…' : 'Create account' }}
            </button>
          </form>
          <div class="text-center mt-3 small">
            Have an account? <a routerLink="/login">Login</a>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  fullName = '';
  email = '';
  password = '';
  busy = false;
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.busy = true;
    this.error = '';
    this.auth.register({ email: this.email, password: this.password, fullName: this.fullName }).subscribe({
      next: () => this.router.navigateByUrl('/products'),
      error: err => {
        this.error = err?.error?.message || 'Registration failed';
        this.busy = false;
      }
    });
  }
}
