import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Db } from './db';
import { AppUser } from './models';

const SESSION_KEY = 'oshop-session';

export const DEMO_ACCOUNTS: Record<string, AppUser> = {
  admin: { name: 'Admin User', email: 'admin@oshop.test', isAdmin: true },
  customer: { name: 'Customer', email: 'customer@oshop.test', isAdmin: false },
};

// The course signs in with Google through Firebase Auth; this stand-in signs in as a demo account.
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly db = inject(Db);
  private readonly router = inject(Router);
  readonly uid = signal(localStorage.getItem(SESSION_KEY));
  readonly appUser = computed(() => {
    const uid = this.uid();
    return uid ? this.db.object<AppUser>(`users/${uid}`)() : null;
  });

  login(account: keyof typeof DEMO_ACCOUNTS, returnUrl = '/'): void {
    const existing = this.db.snapshot<AppUser>(`users/${account}`);
    // like the course: save the user on login, but never overwrite the admin flag
    this.db.set(`users/${account}`, {
      ...DEMO_ACCOUNTS[account],
      isAdmin: existing?.isAdmin ?? DEMO_ACCOUNTS[account].isAdmin,
    });
    localStorage.setItem(SESSION_KEY, account);
    this.uid.set(account);
    this.router.navigateByUrl(returnUrl);
  }

  logout(): void {
    localStorage.removeItem(SESSION_KEY);
    this.uid.set(null);
    this.router.navigate(['/']);
  }
}
