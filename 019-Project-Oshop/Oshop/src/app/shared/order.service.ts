import { Injectable, computed, inject } from '@angular/core';
import { Db } from './db';
import { Order, Shipping, ShoppingCart, cartTotals } from './models';
import { ShoppingCartService } from './shopping-cart.service';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly db = inject(Db);
  private readonly cartService = inject(ShoppingCartService);
  readonly orders = this.db.list<Order>('orders');

  ordersByUser(userId: string) {
    return computed(() => this.orders().filter((o) => o.value.userId === userId));
  }

  /** Saves the cart as an order, empties the cart and returns the order id. */
  placeOrder(userId: string, shipping: Shipping, cart: ShoppingCart): string {
    const items = Object.values(cart.items ?? {}).map((i) => ({
      product: { title: i.product.title, imageUrl: i.product.imageUrl, price: i.product.price },
      quantity: i.quantity,
      totalPrice: i.quantity * i.product.price,
    }));
    const order: Order = {
      userId,
      datePlaced: Date.now(),
      shipping,
      items,
      totalPrice: cartTotals(cart).price,
    };
    const id = this.db.push('orders', order);
    this.cartService.clearCart();
    return id;
  }
}
