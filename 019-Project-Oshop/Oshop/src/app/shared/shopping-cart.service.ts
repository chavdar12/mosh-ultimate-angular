import { Injectable, computed, inject, signal } from '@angular/core';
import { Db } from './db';
import { Keyed, Product, ShoppingCart, cartTotals } from './models';

const CART_KEY = 'cartId';

@Injectable({ providedIn: 'root' })
export class ShoppingCartService {
  private readonly db = inject(Db);
  private readonly cartId = signal(localStorage.getItem(CART_KEY));

  readonly cart = computed(() => {
    const id = this.cartId();
    return id ? this.db.object<ShoppingCart>(`shopping-carts/${id}`)() : null;
  });
  readonly totals = computed(() => cartTotals(this.cart()));

  quantityOf(productId: string): number {
    return this.cart()?.items?.[productId]?.quantity ?? 0;
  }

  addToCart(product: Keyed<Product>): void {
    this.changeQuantity(product, 1);
  }

  removeFromCart(product: Keyed<Product>): void {
    this.changeQuantity(product, -1);
  }

  clearCart(): void {
    const id = this.cartId();
    if (id) this.db.remove(`shopping-carts/${id}/items`);
  }

  private changeQuantity({ key, value }: Keyed<Product>, change: number): void {
    const cartId = this.getOrCreateCartId();
    const quantity = this.quantityOf(key) + change;
    const path = `shopping-carts/${cartId}/items/${key}`;
    if (quantity <= 0) this.db.remove(path);
    else this.db.set(path, { product: value, quantity });
  }

  private getOrCreateCartId(): string {
    let id = this.cartId();
    if (!id) {
      id = this.db.push('shopping-carts', { dateCreated: Date.now(), items: {} });
      localStorage.setItem(CART_KEY, id);
      this.cartId.set(id);
    }
    return id;
  }
}
