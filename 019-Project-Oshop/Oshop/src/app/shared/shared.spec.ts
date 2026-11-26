import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Db } from './db';
import { Keyed, Product } from './models';
import { OrderService } from './order.service';
import { ShoppingCartService } from './shopping-cart.service';

const bread: Keyed<Product> = {
  key: 'p1',
  value: { title: 'Bread', price: 2, category: 'bread', imageUrl: 'https://x/b.png' },
};
const milk: Keyed<Product> = {
  key: 'p2',
  value: { title: 'Milk', price: 1.5, category: 'dairy', imageUrl: 'https://x/m.png' },
};

describe('Oshop shared services', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('Db reads, writes, pushes and removes by path, live', () => {
    const db = TestBed.inject(Db);
    const products = db.list<Product>('products');
    const key = db.push('products', bread.value);
    expect(products()).toEqual([{ key, value: bread.value }]);
    db.update(`products/${key}`, { price: 3 });
    expect(db.snapshot<Product>(`products/${key}`)!.price).toBe(3);
    db.remove(`products/${key}`);
    expect(products()).toEqual([]);
    expect(JSON.parse(localStorage.getItem('oshop-db')!)).toEqual({ products: {} });
  });

  it('cart adds, counts, totals, removes and clears', () => {
    const cart = TestBed.inject(ShoppingCartService);
    cart.addToCart(bread);
    cart.addToCart(bread);
    cart.addToCart(milk);
    expect(cart.totals()).toEqual({ count: 3, price: 5.5 });
    expect(localStorage.getItem('cartId')).toBeTruthy();
    cart.removeFromCart(milk);
    expect(cart.quantityOf('p2')).toBe(0);
    cart.clearCart();
    expect(cart.totals().count).toBe(0);
  });

  it('placing an order saves it for the user and empties the cart', () => {
    const cart = TestBed.inject(ShoppingCartService);
    const orders = TestBed.inject(OrderService);
    cart.addToCart(bread);
    cart.addToCart(milk);
    const shipping = { name: 'Ann', addressLine1: '1 St', addressLine2: '', city: 'Sofia' };
    orders.placeOrder('customer', shipping, cart.cart()!);
    const [order] = orders.ordersByUser('customer')();
    expect(order.value.totalPrice).toBe(3.5);
    expect(order.value.items.map((i) => i.product.title)).toEqual(['Bread', 'Milk']);
    expect(cart.totals().count).toBe(0);
  });
});
