import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, map } from 'rxjs';
import { decodeToken, isExpired } from './jwt';

const KEY = 'token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly tokenValue = signal(localStorage.getItem(KEY));

  readonly currentUser = computed(() => {
    const token = this.tokenValue();
    const payload = token ? decodeToken(token) : null;
    return payload && !isExpired(payload) ? payload : null;
  });
  readonly isLoggedIn = computed(() => this.currentUser() !== null);

  get token(): string | null {
    return this.tokenValue();
  }

  login(credentials: { email: string; password: string }): Observable<boolean> {
    return this.http.post<{ token?: string }>('/api/authenticate', credentials).pipe(
      map(({ token }) => {
        if (!token) return false;
        localStorage.setItem(KEY, token);
        this.tokenValue.set(token);
        return true;
      }),
    );
  }

  logout(): void {
    localStorage.removeItem(KEY);
    this.tokenValue.set(null);
  }
}
