import { Component, inject, input } from '@angular/core';
import { Keyed, Product } from './models';
import { ShoppingCartService } from './shopping-cart.service';

@Component({
  selector: 'app-product-quantity',
  template: `
    <div class="input-group">
      <button
        type="button"
        class="btn btn-secondary minus"
        (click)="cart.removeFromCart(product())"
        aria-label="Remove one"
      >
        −
      </button>
      <span class="form-control text-center quantity"
        >{{ cart.quantityOf(product().key) }} in cart</span
      >
      <button
        type="button"
        class="btn btn-secondary plus"
        (click)="cart.addToCart(product())"
        aria-label="Add one"
      >
        +
      </button>
    </div>
  `,
})
export class ProductQuantity {
  readonly product = input.required<Keyed<Product>>();
  protected readonly cart = inject(ShoppingCartService);
}
