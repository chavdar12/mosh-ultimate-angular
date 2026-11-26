import { Component, inject } from '@angular/core';
import { OrderService } from '../shared/order.service';
import { OrdersTable } from '../shared/orders-table';

@Component({
  selector: 'app-admin-orders',
  imports: [OrdersTable],
  template: `<h2>Orders</h2>
    <app-orders-table [orders]="orders()" />`,
})
export class AdminOrders {
  protected readonly orders = inject(OrderService).orders;
}
