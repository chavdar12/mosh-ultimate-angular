import { Injectable, inject } from '@angular/core';
import { Db } from './db';
import { Category, Product } from './models';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly db = inject(Db);
  readonly products = this.db.list<Product>('products');
  readonly categories = this.db.list<Category>('categories');

  get(id: string): Product | null {
    return this.db.snapshot<Product>(`products/${id}`);
  }

  create(product: Product): string {
    return this.db.push('products', product);
  }

  update(id: string, product: Product): void {
    this.db.set(`products/${id}`, product);
  }

  delete(id: string): void {
    this.db.remove(`products/${id}`);
  }
}
