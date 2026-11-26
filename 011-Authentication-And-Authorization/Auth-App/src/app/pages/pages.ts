import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    @if (auth.currentUser(); as user) {
      <p class="welcome">Welcome {{ user.name }}</p>
      <ul>
        @if (user.admin) {
          <li><a routerLink="/admin">Admin</a></li>
        }
        <li><a href="#" (click)="auth.logout(); $event.preventDefault()">Logout</a></li>
      </ul>
    } @else {
      <a routerLink="/login">Login</a>
    }
  `,
})
export class Home {
  protected readonly auth = inject(AuthService);
}

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  template: `
    <form #f="ngForm" (ngSubmit)="signIn(f.value)">
      @if (invalidLogin()) {
        <div class="alert alert-danger error">Invalid username and/or password.</div>
      }
      <input ngModel name="email" type="email" class="form-control mb-2" aria-label="Email" />
      <input
        ngModel
        name="password"
        type="password"
        class="form-control mb-2"
        aria-label="Password"
      />
      <button class="btn btn-primary">Login</button>
    </form>
  `,
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  protected readonly invalidLogin = signal(false);

  signIn(credentials: { email: string; password: string }): void {
    this.auth.login(credentials).subscribe((ok) => {
      if (!ok) return this.invalidLogin.set(true);
      this.router.navigateByUrl(this.route.snapshot.queryParamMap.get('returnUrl') ?? '/');
    });
  }
}

@Component({
  selector: 'app-admin',
  template: `<h2>Orders</h2>
    <ul>
      @for (order of orders(); track order) {
        <li class="order">Order {{ order }}</li>
      }
    </ul>`,
})
export class Admin {
  protected readonly orders = toSignal(inject(HttpClient).get<number[]>('/api/orders'), {
    initialValue: [],
  });
}

@Component({
  selector: 'app-no-access',
  template: `<h2>Access Denied</h2>`,
})
export class NoAccess {}
