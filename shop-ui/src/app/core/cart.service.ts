import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CartItem } from '../models/cart.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private api = 'http://localhost:8080/api/cart';
  constructor(private http: HttpClient) {}

  list(): Observable<CartItem[]> {
    return this.http.get<CartItem[]>(this.api);
  }

  add(productId: number, quantity: number): Observable<void> {
    return this.http.post<void>(this.api, { productId, quantity });
  }

  update(productId: number, quantity: number): Observable<void> {
    return this.http.put<void>(`${this.api}/${productId}?quantity=${quantity}`, {});
  }

  remove(productId: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${productId}`);
  }
}
