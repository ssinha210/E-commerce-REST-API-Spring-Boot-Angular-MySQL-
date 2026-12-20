import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/product.service';
import { CartService } from '../../core/cart.service';
import { AuthService } from '../../core/auth.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="mb-0">Products</h4>
      <div class="input-group" style="max-width: 320px;">
        <input class="form-control" placeholder="Search…" [(ngModel)]="q"
               (keyup.enter)="search()" />
        <button class="btn btn-outline-secondary" (click)="search()">Go</button>
      </div>
    </div>

    @if (loading()) { <div class="text-muted">Loading…</div> }

    <div class="row g-3">
      @for (p of products(); track p.id) {
        <div class="col-sm-6 col-md-4 col-lg-3">
          <div class="card h-100">
            <div class="card-body d-flex flex-column">
              <h6 class="card-title">{{ p.name }}</h6>
              <p class="card-text small text-muted flex-grow-1">{{ p.description }}</p>
              <div class="d-flex justify-content-between align-items-center mb-2">
                <strong>{{ p.price | currency:'USD' }}</strong>
                <span class="badge" [class.text-bg-success]="p.stock>0" [class.text-bg-secondary]="p.stock===0">
                  {{ p.stock > 0 ? p.stock + ' in stock' : 'Out' }}
                </span>
              </div>
              <button class="btn btn-primary btn-sm"
                      [disabled]="p.stock === 0 || !auth.isLoggedIn()"
                      (click)="addToCart(p)">
                Add to cart
              </button>
              @if (!auth.isLoggedIn()) {
                <small class="text-muted mt-1">Login to buy</small>
              }
            </div>
          </div>
        </div>
      }
    </div>

    @if (page()?.totalPages! > 1) {
      <nav class="mt-4 d-flex justify-content-center">
        <ul class="pagination">
          <li class="page-item" [class.disabled]="page()!.number === 0">
            <button class="page-link" (click)="goTo(page()!.number - 1)">‹</button>
          </li>
          <li class="page-item disabled">
            <span class="page-link">{{ page()!.number + 1 }} / {{ page()!.totalPages }}</span>
          </li>
          <li class="page-item" [class.disabled]="page()!.number + 1 >= page()!.totalPages">
            <button class="page-link" (click)="goTo(page()!.number + 1)">›</button>
          </li>
        </ul>
      </nav>
    }
  `
})
export class ProductsComponent implements OnInit {
  products = signal<Product[]>([]);
  page = signal<any>(null);
  loading = signal(false);
  q = '';
  toast = '';

  constructor(private productService: ProductService,
              private cart: CartService,
              public auth: AuthService) {}

  ngOnInit() { this.load(0); }

  load(page: number) {
    this.loading.set(true);
    this.productService.list(this.q, page, 12).subscribe({
      next: res => {
        this.products.set(res.content);
        this.page.set(res);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  search() { this.load(0); }
  goTo(n: number) {
    const p = this.page();
    if (!p || n < 0 || n >= p.totalPages) return;
    this.load(n);
  }

  addToCart(p: Product) {
    this.cart.add(p.id, 1).subscribe({
      next: () => alert(`Added "${p.name}" to cart`),
      error: err => alert(err?.error?.message || 'Could not add to cart')
    });
  }
}
