import { Component, OnInit, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Product } from '../shared/models';
import { ProductCard } from '../shared/product-card';
import { ProductService } from '../shared/product.service';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule, ProductCard],
  template: `
    <div class="row">
      <form class="col-md-6" [formGroup]="form" (ngSubmit)="save()" novalidate>
        <div class="mb-3">
          <label class="form-label" for="title">Title</label>
          <input id="title" class="form-control" formControlName="title" />
          @if (form.controls.title.touched && form.controls.title.invalid) {
            <div class="alert alert-danger error">Title is required.</div>
          }
        </div>
        <div class="mb-3">
          <label class="form-label" for="price">Price</label>
          <div class="input-group">
            <span class="input-group-text">$</span>
            <input id="price" type="number" class="form-control" formControlName="price" />
          </div>
          @if (form.controls.price.touched && form.controls.price.invalid) {
            <div class="alert alert-danger error">
              @if (form.controls.price.errors?.['required']) {
                Price is required.
              }
              @if (form.controls.price.errors?.['min']) {
                Price should be 0 or higher.
              }
            </div>
          }
        </div>
        <div class="mb-3">
          <label class="form-label" for="category">Category</label>
          <select id="category" class="form-select" formControlName="category">
            <option value=""></option>
            @for (c of service.categories(); track c.key) {
              <option [value]="c.key">{{ c.value.name }}</option>
            }
          </select>
        </div>
        <div class="mb-3">
          <label class="form-label" for="imageUrl">Image URL</label>
          <input id="imageUrl" type="url" class="form-control" formControlName="imageUrl" />
          @if (form.controls.imageUrl.touched && form.controls.imageUrl.invalid) {
            <div class="alert alert-danger error">
              @if (form.controls.imageUrl.errors?.['required']) {
                Image URL is required.
              }
              @if (form.controls.imageUrl.errors?.['pattern']) {
                Please enter a valid URL.
              }
            </div>
          }
        </div>
        <button class="btn btn-primary me-2" [disabled]="form.invalid">Save</button>
        @if (id()) {
          <button type="button" class="btn btn-danger delete" (click)="delete()">Delete</button>
        }
      </form>
      <div class="col-md-6">
        <app-product-card [product]="{ key: 'preview', value: preview() }" [showActions]="false" />
      </div>
    </div>
  `,
})
export class ProductForm implements OnInit {
  protected readonly service = inject(ProductService);
  private readonly router = inject(Router);
  /** Route param; absent for a new product. */
  readonly id = input<string>();

  readonly form = inject(FormBuilder).nonNullable.group({
    title: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    category: ['', Validators.required],
    imageUrl: ['', [Validators.required, Validators.pattern(/^https?:\/\/\S+$/)]],
  });
  private readonly value = toSignal(this.form.valueChanges, {
    initialValue: this.form.getRawValue(),
  });
  protected readonly preview = computed(
    () => ({ ...this.form.getRawValue(), ...this.value() }) as Product,
  );

  ngOnInit(): void {
    const id = this.id();
    const product = id ? this.service.get(id) : null;
    if (product) this.form.setValue(product);
  }

  save(): void {
    const id = this.id();
    if (id) this.service.update(id, this.form.getRawValue());
    else this.service.create(this.form.getRawValue());
    this.router.navigate(['/admin/products']);
  }

  delete(): void {
    if (!confirm('Are you sure you want to delete this product?')) return;
    this.service.delete(this.id()!);
    this.router.navigate(['/admin/products']);
  }
}
