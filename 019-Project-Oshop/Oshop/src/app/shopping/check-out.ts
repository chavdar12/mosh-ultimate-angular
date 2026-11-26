import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../shared/auth.service';
import { OrderService } from '../shared/order.service';
import { ShoppingCartService } from '../shared/shopping-cart.service';

@Component({
  selector: 'app-check-out',
  imports: [ReactiveFormsModule, CurrencyPipe],
  template: `
    <h2>Shipping</h2>
    <div class="row">
      <form class="col-md-6" [formGroup]="form" (ngSubmit)="placeOrder()" novalidate>
        @for (field of fields; track field.name) {
          <div class="mb-3">
            <label class="form-label" [for]="field.name">{{ field.label }}</label>
            <input class="form-control" [id]="field.name" [formControlName]="field.name" />
          </div>
        }
        <button class="btn btn-primary" [disabled]="form.invalid || !cart.totals().count">
          Place Order
        </button>
      </form>
      <div class="col-md-6">
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">Order Summary</h5>
            <p class="card-text">You have {{ cart.totals().count }} items in your shopping cart.</p>
            <ul class="list-group list-group-flush">
              @for (item of items(); track item.product.title) {
                <li class="list-group-item d-flex justify-content-between">
                  {{ item.quantity }} x {{ item.product.title }}
                  <span>{{ item.quantity * item.product.price | currency: 'USD' }}</span>
                </li>
              }
              <li class="list-group-item d-flex justify-content-between fw-bold">
                Total <span class="total">{{ cart.totals().price | currency: 'USD' }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class CheckOut {
  protected readonly cart = inject(ShoppingCartService);
  private readonly orders = inject(OrderService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly fields = [
    { name: 'name', label: 'Name' },
    { name: 'addressLine1', label: 'Address line 1' },
    { name: 'addressLine2', label: 'Address line 2' },
    { name: 'city', label: 'City' },
  ] as const;
  readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', Validators.required],
    addressLine1: ['', Validators.required],
    addressLine2: [''],
    city: ['', Validators.required],
  });
  protected readonly items = computed(() => Object.values(this.cart.cart()?.items ?? {}));

  placeOrder(): void {
    const cart = this.cart.cart();
    if (!cart) return;
    const id = this.orders.placeOrder(this.auth.uid()!, this.form.getRawValue(), cart);
    this.router.navigate(['/order-success', id]);
  }
}
