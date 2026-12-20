import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/product.service';
import { Product, ProductRequest } from '../../models/product.model';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="mb-0">Admin · Products</h4>
      <button class="btn btn-primary btn-sm" (click)="newItem()">+ New product</button>
    </div>

    <div class="row g-4">
      <div class="col-md-8">
        <table class="table bg-white align-middle">
          <thead>
            <tr><th>ID</th><th>Name</th><th class="text-end">Price</th><th class="text-end">Stock</th><th></th></tr>
          </thead>
          <tbody>
            @for (p of products(); track p.id) {
              <tr>
                <td>{{ p.id }}</td>
                <td>{{ p.name }}</td>
                <td class="text-end">{{ p.price | currency:'USD' }}</td>
                <td class="text-end">{{ p.stock }}</td>
                <td class="text-end">
                  <button class="btn btn-sm btn-outline-secondary me-1" (click)="edit(p)">Edit</button>
                  <button class="btn btn-sm btn-outline-danger" (click)="del(p)">Delete</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      <div class="col-md-4">
        <div class="card p-3">
          <h6 class="mb-3">{{ editingId ? 'Edit product #' + editingId : 'Create product' }}</h6>
          <form (ngSubmit)="save()">
            <div class="mb-2">
              <label class="form-label small">Name</label>
              <input class="form-control form-control-sm" [(ngModel)]="form.name" name="name" required />
            </div>
            <div class="mb-2">
              <label class="form-label small">Description</label>
              <textarea class="form-control form-control-sm" rows="2" [(ngModel)]="form.description" name="description"></textarea>
            </div>
            <div class="mb-2">
              <label class="form-label small">Price</label>
              <input class="form-control form-control-sm" type="number" step="0.01" min="0" [(ngModel)]="form.price" name="price" required />
            </div>
            <div class="mb-3">
              <label class="form-label small">Stock</label>
              <input class="form-control form-control-sm" type="number" min="0" [(ngModel)]="form.stock" name="stock" required />
            </div>
            <div class="d-flex gap-2">
              <button class="btn btn-primary btn-sm flex-grow-1" [disabled]="busy">{{ editingId ? 'Update' : 'Create' }}</button>
              @if (editingId) {
                <button type="button" class="btn btn-outline-secondary btn-sm" (click)="newItem()">Cancel</button>
              }
            </div>
          </form>
        </div>
      </div>
    </div>
  `
})
export class AdminProductsComponent implements OnInit {
  products = signal<Product[]>([]);
  editingId: number | null = null;
  busy = false;
  form: ProductRequest = { name: '', description: '', price: 0, stock: 0 };

  constructor(private svc: ProductService) {}

  ngOnInit() { this.reload(); }

  reload() {
    this.svc.list('', 0, 100).subscribe(res => this.products.set(res.content));
  }

  newItem() {
    this.editingId = null;
    this.form = { name: '', description: '', price: 0, stock: 0 };
  }

  edit(p: Product) {
    this.editingId = p.id;
    this.form = { name: p.name, description: p.description ?? '', price: p.price, stock: p.stock };
  }

  save() {
    this.busy = true;
    const req$ = this.editingId
      ? this.svc.update(this.editingId, this.form)
      : this.svc.create(this.form);

    req$.subscribe({
      next: () => { this.busy = false; this.newItem(); this.reload(); },
      error: err => { this.busy = false; alert(err?.error?.message || 'Save failed'); }
    });
  }

  del(p: Product) {
    if (!confirm(`Delete "${p.name}"?`)) return;
    this.svc.delete(p.id).subscribe(() => this.reload());
  }
}
