import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductQuantity } from '../shared/product-quantity';
import { ShoppingCartService } from '../shared/shopping-cart.service';

@Component({
  selector: 'app-shopping-cart',
  imports: [CurrencyPipe, RouterLink, ProductQuantity],
  template: `
    <h2>Shopping Cart</h2>
    <p class="summary">
      You have {{ cart.totals().count }} items in your shopping cart.
      @if (cart.totals().count) {
        <button type="button" class="btn btn-sm btn-link clear" (click)="cart.clearCart()">
          Clear Shopping Cart
        </button>
      }
    </p>
    <table class="table">
      <thead>
        <tr>
          <th></th>
          <th>Product</th>
          <th class="text-center">Quantity</th>
          <th class="text-end">Price</th>
        </tr>
      </thead>
      <tbody>
        @for (item of items(); track item.key) {
          <tr>
            <td>
              <img
                [src]="item.value.product.imageUrl"
                [alt]="item.value.product.title"
                width="60"
              />
            </td>
            <td>{{ item.value.product.title }}</td>
            <td>
              <app-product-quantity [product]="{ key: item.key, value: item.value.product }" />
            </td>
            <td class="text-end">
              {{ item.value.quantity * item.value.product.price | currency: 'USD' }}
            </td>
          </tr>
        }
      </tbody>
      <tfoot>
        <tr>
          <th colspan="3"></th>
          <th class="text-end total">{{ cart.totals().price | currency: 'USD' }}</th>
        </tr>
      </tfoot>
    </table>
    @if (cart.totals().count) {
      <a class="btn btn-primary" routerLink="/check-out">Check Out</a>
    }
  `,
})
export class ShoppingCart {
  protected readonly cart = inject(ShoppingCartService);
  protected readonly items = computed(() =>
    Object.entries(this.cart.cart()?.items ?? {}).map(([key, value]) => ({ key, value })),
  );
}
