import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { environment } from '../../../enviroments/environment';
import { ApiResponse } from '../models/api-response.model';
import { AuthUser, LoginRequest, RegisterRequest, UserRole } from '../models/auth.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly storageKey = 'mercato_user';

  private readonly _currentUser = signal<AuthUser | null>(this.loadStoredUser());

  readonly currentUser = this._currentUser.asReadonly();
  readonly isLoggedIn = computed(() => this._currentUser() !== null);
  readonly userRole = computed<UserRole | null>(() => this._currentUser()?.role ?? null);
  readonly accessToken = computed(() => this._currentUser()?.accessToken ?? null);

  login(payload: LoginRequest) {
    return this.http
      .post<ApiResponse<AuthUser>>(`${environment.apiUrl}/auth/login`, payload, {
        withCredentials: true
      })
      .pipe(
        tap((res) => {
          if (res.success && res.data) {
            this.setSession(res.data);
          }
        })
      );
  }

  register(payload: RegisterRequest) {
    return this.http
      .post<ApiResponse<AuthUser>>(`${environment.apiUrl}/auth/register`, payload, {
        withCredentials: true
      })
      .pipe(
        tap((res) => {
          if (res.success && res.data) {
            this.setSession(res.data);
          }
        })
      );
  }

  logout() {
    this.http
      .post(`${environment.apiUrl}/auth/logout`, {}, { withCredentials: true })
      .subscribe({ error: () => {} });

    localStorage.removeItem(this.storageKey);
    this._currentUser.set(null);
    this.router.navigate(['/auth/login']);
  }

  private setSession(user: AuthUser): void {
    localStorage.setItem(this.storageKey, JSON.stringify(user));
    this._currentUser.set(user);
  }

  private loadStoredUser(): AuthUser | null {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      return null;
    }
  }
}