import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../core/order.service';
import { Order } from '../../models/order.model';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h4 class="mb-3">My Orders</h4>

    @if (loading()) { <div class="text-muted">Loading…</div> }

    @if (!loading() && orders().length === 0) {
      <div class="alert alert-info">You have no orders yet.</div>
    }

    @for (o of orders(); track o.id) {
      <div class="card mb-3">
        <div class="card-header d-flex justify-content-between">
          <span>Order #{{ o.id }}</span>
          <span class="badge text-bg-primary">{{ o.status }}</span>
        </div>
        <div class="card-body">
          <p class="text-muted small mb-2">{{ o.createdAt | date:'medium' }}</p>
          <table class="table table-sm mb-2">
            <thead>
              <tr><th>Product</th><th class="text-end">Unit</th><th class="text-end">Qty</th><th class="text-end">Line</th></tr>
            </thead>
            <tbody>
              @for (it of o.items; track it.productId) {
                <tr>
                  <td>{{ it.productName }}</td>
                  <td class="text-end">{{ it.unitPrice | currency:'USD' }}</td>
                  <td class="text-end">{{ it.quantity }}</td>
                  <td class="text-end">{{ it.unitPrice * it.quantity | currency:'USD' }}</td>
                </tr>
              }
            </tbody>
            <tfoot>
              <tr>
                <th colspan="3" class="text-end">Total</th>
                <th class="text-end">{{ o.total | currency:'USD' }}</th>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    }
  `
})
export class OrdersComponent implements OnInit {
  orders = signal<Order[]>([]);
  loading = signal(false);

  constructor(private orderService: OrderService) {}

  ngOnInit() {
    this.loading.set(true);
    this.orderService.listMine().subscribe({
      next: res => { this.orders.set(res); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }
}
