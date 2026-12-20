import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private api = 'http://localhost:8080/api/orders';
  constructor(private http: HttpClient) {}

  placeFromCart(): Observable<Order> {
    return this.http.post<Order>(this.api, {});
  }

  listMine(): Observable<Order[]> {
    return this.http.get<Order[]>(this.api);
  }
}
