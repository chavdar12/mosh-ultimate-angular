import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-order-success',
  imports: [RouterLink],
  template: `
    <h2>Thank you!</h2>
    <p class="order">Your order {{ id() }} has been placed.</p>
    <a routerLink="/my/orders">See my orders</a>
  `,
})
export class OrderSuccess {
  readonly id = input.required<string>();
}
