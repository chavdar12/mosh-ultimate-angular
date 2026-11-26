import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../shared/product.service';

@Component({
  selector: 'app-admin-products',
  imports: [RouterLink, CurrencyPipe],
  template: `
    <a class="btn btn-primary mb-3" routerLink="/admin/products/new">New Product</a>
    <input
      class="form-control mb-3"
      placeholder="Search..."
      aria-label="Search products"
      (input)="query.set($any($event.target).value)"
    />
    <table class="table">
      <thead>
        <tr>
          <th>Title</th>
          <th>Price</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        @for (p of filtered(); track p.key) {
          <tr>
            <td class="title">{{ p.value.title }}</td>
            <td>{{ p.value.price | currency: 'USD' }}</td>
            <td><a [routerLink]="['/admin/products', p.key]">Edit</a></td>
          </tr>
        }
      </tbody>
    </table>
  `,
})
export class AdminProducts {
  private readonly service = inject(ProductService);
  protected readonly query = signal('');
  protected readonly filtered = computed(() =>
    this.service
      .products()
      .filter((p) => p.value.title.toLowerCase().includes(this.query().toLowerCase())),
  );
}
