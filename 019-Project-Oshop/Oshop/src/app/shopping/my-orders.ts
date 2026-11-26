import { Component, computed, inject } from '@angular/core';
import { AuthService } from '../shared/auth.service';
import { OrderService } from '../shared/order.service';
import { OrdersTable } from '../shared/orders-table';

@Component({
  selector: 'app-my-orders',
  imports: [OrdersTable],
  template: `<h2>My Orders</h2>
    <app-orders-table [orders]="orders()" />`,
})
export class MyOrders {
  private readonly service = inject(OrderService);
  private readonly auth = inject(AuthService);
  protected readonly orders = computed(() =>
    this.service.orders().filter((o) => o.value.userId === this.auth.uid()),
  );
}
