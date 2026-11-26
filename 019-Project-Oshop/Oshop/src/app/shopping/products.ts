import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductCard } from '../shared/product-card';
import { ProductService } from '../shared/product.service';

@Component({
  selector: 'app-products',
  imports: [RouterLink, ProductCard],
  template: `
    <div class="row">
      <div class="col-md-3">
        <div class="list-group mb-3">
          <a
            class="list-group-item list-group-item-action"
            routerLink="/"
            [class.active]="!category()"
            >All Categories</a
          >
          @for (c of service.categories(); track c.key) {
            <a
              class="list-group-item list-group-item-action"
              routerLink="/"
              [queryParams]="{ category: c.key }"
              [class.active]="category() === c.key"
              >{{ c.value.name }}</a
            >
          }
        </div>
      </div>
      <div class="col-md-9">
        <div class="row row-cols-1 row-cols-md-3 g-3">
          @for (p of filtered(); track p.key) {
            <div class="col product"><app-product-card [product]="p" /></div>
          }
        </div>
      </div>
    </div>
  `,
})
export class Products {
  protected readonly service = inject(ProductService);
  /** ?category= query param */
  readonly category = input<string>();
  protected readonly filtered = computed(() =>
    this.service.products().filter((p) => !this.category() || p.value.category === this.category()),
  );
}
