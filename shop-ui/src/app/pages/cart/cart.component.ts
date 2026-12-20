import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../core/cart.service';
import { OrderService } from '../../core/order.service';
import { CartItem } from '../../models/cart.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h4 class="mb-3">My Cart</h4>

    @if (loading()) { <div class="text-muted">Loading…</div> }

    @if (!loading() && items().length === 0) {
      <div class="alert alert-info">Your cart is empty.</div>
    }

    @if (items().length > 0) {
      <table class="table align-middle bg-white">
        <thead>
          <tr>
            <th>Product</th>
            <th class="text-end">Unit</th>
            <th class="text-center">Qty</th>
            <th class="text-end">Line total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          @for (it of items(); track it.productId) {
            <tr>
              <td>{{ it.productName }}</td>
              <td class="text-end">{{ it.unitPrice | currency:'USD' }}</td>
              <td class="text-center" style="max-width: 120px;">
                <input class="form-control form-control-sm" type="number" min="1"
                       [value]="it.quantity"
                       (change)="updateQty(it, $event)" />
              </td>
              <td class="text-end">{{ it.lineTotal | currency:'USD' }}</td>
              <td class="text-end">
                <button class="btn btn-sm btn-outline-danger" (click)="remove(it)">Remove</button>
              </td>
            </tr>
          }
        </tbody>
        <tfoot>
          <tr>
            <th colspan="3" class="text-end">Total</th>
            <th class="text-end">{{ total() | currency:'USD' }}</th>
            <th></th>
          </tr>
        </tfoot>
      </table>

      <div class="d-flex justify-content-end">
        <button class="btn btn-success" [disabled]="busy()" (click)="place()">
          {{ busy() ? 'Placing…' : 'Place order' }}
        </button>
      </div>
    }
  `
})
export class CartComponent implements OnInit {
  items = signal<CartItem[]>([]);
  loading = signal(false);
  busy = signal(false);

  constructor(private cart: CartService,
              private orders: OrderService,
              private router: Router) {}

  ngOnInit() { this.refresh(); }

  refresh() {
    this.loading.set(true);
    this.cart.list().subscribe({
      next: res => { this.items.set(res); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  total() {
    return this.items().reduce((s, i) => s + i.lineTotal, 0);
  }

  updateQty(it: CartItem, ev: Event) {
    const qty = Number((ev.target as HTMLInputElement).value);
    if (qty < 1) return;
    this.cart.update(it.productId, qty).subscribe({
      next: () => this.refresh(),
      error: err => alert(err?.error?.message || 'Update failed')
    });
  }

  remove(it: CartItem) {
    if (!confirm(`Remove "${it.productName}" from cart?`)) return;
    this.cart.remove(it.productId).subscribe(() => this.refresh());
  }

  place() {
    this.busy.set(true);
    this.orders.placeFromCart().subscribe({
      next: () => { this.busy.set(false); this.router.navigateByUrl('/orders'); },
      error: err => { this.busy.set(false); alert(err?.error?.message || 'Order failed'); }
    });
  }
}
