import { CurrencyPipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { Keyed, Product } from './models';
import { ProductQuantity } from './product-quantity';
import { ShoppingCartService } from './shopping-cart.service';

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe, ProductQuantity],
  template: `
    <div class="card h-100">
      @if (product().value.imageUrl) {
        <img class="card-img-top" [src]="product().value.imageUrl" [alt]="product().value.title" />
      }
      <div class="card-body">
        <h5 class="card-title">{{ product().value.title }}</h5>
        <p class="card-text">{{ product().value.price | currency: 'USD' }}</p>
      </div>
      @if (showActions()) {
        <div class="card-footer">
          @if (cart.quantityOf(product().key) === 0) {
            <button
              type="button"
              class="btn btn-secondary w-100 add"
              (click)="cart.addToCart(product())"
            >
              Add to Cart
            </button>
          } @else {
            <app-product-quantity [product]="product()" />
          }
        </div>
      }
    </div>
  `,
})
export class ProductCard {
  readonly product = input.required<Keyed<Product>>();
  readonly showActions = input(true);
  protected readonly cart = inject(ShoppingCartService);
}
