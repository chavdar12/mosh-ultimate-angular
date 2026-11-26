import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

// Lesson code: ngModel, ngModelGroup, built-in validators, error messages, select, checkbox, radio.
@Component({
  selector: 'app-contact-form',
  imports: [FormsModule, JsonPipe],
  template: `
    <form #f="ngForm" (ngSubmit)="submit(f)" novalidate>
      <div ngModelGroup="contact" #contact="ngModelGroup">
        @if (contact.touched && !contact.valid) {
          <div class="alert alert-danger">Contact details are invalid.</div>
        }
        <div class="mb-3">
          <label class="form-label" for="firstName">First Name</label>
          <input
            #firstName="ngModel"
            ngModel
            name="firstName"
            id="firstName"
            class="form-control"
            required
            minlength="3"
            maxlength="10"
            pattern="[a-zA-Z]+"
          />
          @if (firstName.touched && firstName.invalid) {
            <div class="alert alert-danger error">
              @if (firstName.errors?.['required']) {
                First name is required.
              }
              @if (firstName.errors?.['minlength']; as e) {
                First name should be minimum {{ e.requiredLength }} characters.
              }
              @if (firstName.errors?.['pattern']) {
                First name should only contain letters.
              }
            </div>
          }
        </div>
      </div>
      <div class="mb-3">
        <label class="form-label" for="comment">Comment</label>
        <textarea ngModel name="comment" id="comment" class="form-control" rows="3"></textarea>
      </div>
      <div class="form-check mb-3">
        <input
          ngModel
          name="isSubscribed"
          id="isSubscribed"
          type="checkbox"
          class="form-check-input"
        />
        <label class="form-check-label" for="isSubscribed">Subscribe to mailing list</label>
      </div>
      <div class="mb-3">
        <label class="form-label" for="contactMethod">Contact Method</label>
        <select ngModel name="contactMethod" id="contactMethod" class="form-select">
          <option value=""></option>
          @for (method of contactMethods; track method.id) {
            <option [ngValue]="method.id">{{ method.name }}</option>
          }
        </select>
      </div>
      @for (method of contactMethods; track method.id) {
        <div class="form-check">
          <input
            ngModel
            type="radio"
            name="contactMethodRadio"
            class="form-check-input"
            [value]="method.id"
            [id]="'m' + method.id"
          />
          <label class="form-check-label" [for]="'m' + method.id">{{ method.name }}</label>
        </div>
      }
      <button class="btn btn-primary mt-3" [disabled]="!f.valid">Submit</button>
    </form>
    <pre class="submitted">{{ submitted() | json }}</pre>
  `,
})
export class ContactForm {
  protected readonly contactMethods = [
    { id: 1, name: 'Email' },
    { id: 2, name: 'Phone' },
  ];
  protected readonly submitted = signal<unknown>(null);

  submit(form: NgForm): void {
    this.submitted.set(form.value);
  }
}
