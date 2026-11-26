import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../shared/auth.service';
import { ShoppingCartService } from '../shared/shopping-cart.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand navbar-light bg-light mb-4">
      <div class="container">
        <a class="navbar-brand" routerLink="/">Oshop</a>
        <ul class="navbar-nav me-auto">
          <li class="nav-item">
            <a class="nav-link" routerLink="/shopping-cart" routerLinkActive="active">
              Shopping Cart
              <span class="badge bg-warning text-dark cart-count">{{ cart.totals().count }}</span>
            </a>
          </li>
        </ul>
        <ul class="navbar-nav">
          @if (auth.appUser(); as user) {
            <li class="nav-item dropdown">
              <button
                type="button"
                class="nav-link dropdown-toggle btn btn-link user"
                [attr.aria-expanded]="open()"
                (click)="open.set(!open())"
              >
                {{ user.name }}
              </button>
              @if (open()) {
                <div class="dropdown-menu dropdown-menu-end show" (click)="open.set(false)">
                  <a class="dropdown-item" routerLink="/my/orders">My Orders</a>
                  @if (user.isAdmin) {
                    <a class="dropdown-item" routerLink="/admin/orders">Manage Orders</a>
                    <a class="dropdown-item" routerLink="/admin/products">Manage Products</a>
                  }
                  <button type="button" class="dropdown-item logout" (click)="auth.logout()">
                    Log Out
                  </button>
                </div>
              }
            </li>
          } @else {
            <li class="nav-item"><a class="nav-link" routerLink="/login">Login</a></li>
          }
        </ul>
      </div>
    </nav>
  `,
})
export class Navbar {
  protected readonly auth = inject(AuthService);
  protected readonly cart = inject(ShoppingCartService);
  protected readonly open = signal(false);
}
