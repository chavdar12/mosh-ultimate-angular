import { Component, inject, input } from '@angular/core';
import { AuthService } from '../shared/auth.service';

@Component({
  selector: 'app-login',
  template: `
    <h2>Login</h2>
    <p>Stand-in for "Sign in with Google": pick a demo account.</p>
    <button
      type="button"
      class="btn btn-primary me-2 customer"
      (click)="auth.login('customer', returnUrl())"
    >
      Customer
    </button>
    <button
      type="button"
      class="btn btn-outline-primary admin"
      (click)="auth.login('admin', returnUrl())"
    >
      Admin
    </button>
  `,
})
export class Login {
  protected readonly auth = inject(AuthService);
  readonly returnUrl = input('/');
}
