import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { Keyed, Order } from './models';

@Component({
  selector: 'app-orders-table',
  imports: [CurrencyPipe, DatePipe],
  template: `
    <table class="table">
      <thead>
        <tr>
          <th>Customer</th>
          <th>Date</th>
          <th>Items</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        @for (order of orders(); track order.key) {
          <tr>
            <td>{{ order.value.shipping.name }}</td>
            <td>{{ order.value.datePlaced | date }}</td>
            <td>{{ order.value.items.length }}</td>
            <td>{{ order.value.totalPrice | currency: 'USD' }}</td>
          </tr>
        } @empty {
          <tr>
            <td colspan="4">No orders yet.</td>
          </tr>
        }
      </tbody>
    </table>
  `,
})
export class OrdersTable {
  readonly orders = input.required<Keyed<Order>[]>();
}
