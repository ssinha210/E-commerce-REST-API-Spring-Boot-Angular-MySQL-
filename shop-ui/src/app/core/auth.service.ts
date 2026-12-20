import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { AuthResponse, LoginRequest, RegisterRequest } from '../models/auth.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = 'http://localhost:8080/api/auth';

  private _user = signal<AuthResponse | null>(this.readStored());
  readonly user = this._user.asReadonly();
  readonly isLoggedIn = computed(() => !!this._user());
  readonly isAdmin = computed(() => this._user()?.role === 'ADMIN');

  constructor(private http: HttpClient, private router: Router) {}

  private readStored(): AuthResponse | null {
    const raw = localStorage.getItem('auth');
    if (!raw) return null;
    try { return JSON.parse(raw); } catch { return null; }
  }

  register(req: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.api}/register`, req)
      .pipe(tap(res => this.store(res)));
  }

  login(req: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.api}/login`, req)
      .pipe(tap(res => this.store(res)));
  }

  private store(res: AuthResponse) {
    localStorage.setItem('auth', JSON.stringify(res));
    localStorage.setItem('token', res.token);
    this._user.set(res);
  }

  logout() {
    localStorage.removeItem('auth');
    localStorage.removeItem('token');
    this._user.set(null);
    this.router.navigateByUrl('/login');
  }
}
