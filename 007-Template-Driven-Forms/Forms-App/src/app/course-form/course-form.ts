import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

export interface NewCourse {
  name: string;
  category: number;
  hasGuarantee: boolean;
}

// Exercise: a new-course form with a required name, a required category drop-down and a guarantee checkbox.
@Component({
  selector: 'app-course-form',
  imports: [FormsModule],
  template: `
    <form #f="ngForm" (ngSubmit)="submit(f)" novalidate>
      <div class="mb-3">
        <label class="form-label" for="name">Course Name</label>
        <input
          #name="ngModel"
          ngModel
          name="name"
          id="name"
          class="form-control"
          required
          minlength="3"
        />
        @if (name.touched && name.invalid) {
          <div class="alert alert-danger error">
            @if (name.errors?.['required']) {
              Name is required.
            }
            @if (name.errors?.['minlength']) {
              Name should be at least 3 characters.
            }
          </div>
        }
      </div>
      <div class="mb-3">
        <label class="form-label" for="category">Category</label>
        <select
          #category="ngModel"
          ngModel
          name="category"
          id="category"
          class="form-select"
          required
        >
          <option value=""></option>
          @for (c of categories; track c.id) {
            <option [ngValue]="c.id">{{ c.name }}</option>
          }
        </select>
        @if (category.touched && category.invalid) {
          <div class="alert alert-danger error">Category is required.</div>
        }
      </div>
      <div class="form-check mb-3">
        <input
          ngModel
          name="hasGuarantee"
          id="hasGuarantee"
          type="checkbox"
          class="form-check-input"
        />
        <label class="form-check-label" for="hasGuarantee">30-day money-back guarantee</label>
      </div>
      <button class="btn btn-primary" [disabled]="f.invalid">Create</button>
    </form>
    @if (created(); as course) {
      <p class="created">Created {{ course.name }}</p>
    }
  `,
})
export class CourseForm {
  protected readonly categories = [
    { id: 1, name: 'Development' },
    { id: 2, name: 'Art' },
    { id: 3, name: 'Languages' },
  ];
  protected readonly created = signal<NewCourse | null>(null);

  submit(form: NgForm): void {
    this.created.set(form.value as NewCourse);
  }
}
