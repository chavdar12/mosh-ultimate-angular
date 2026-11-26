import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsernameValidators } from './username.validators';

// Lesson code: FormGroup / FormControl via FormBuilder, sync + async custom validators,
// form-level errors on submit, nested groups and a FormArray of topics.
@Component({
  selector: 'app-signup-form',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="login()" novalidate>
      @if (form.errors?.['invalidLogin']) {
        <div class="alert alert-danger form-error">The username or password is invalid.</div>
      }
      <div formGroupName="account">
        <div class="mb-3">
          <label class="form-label" for="username">Username</label>
          <input formControlName="username" id="username" class="form-control" />
          @if (username.pending) {
            <div class="checking">Checking for uniqueness...</div>
          }
          @if (username.touched && username.invalid) {
            <div class="alert alert-danger error">
              @if (username.errors?.['required']) {
                Username is required.
              }
              @if (username.errors?.['minlength']) {
                Username should be at least 3 characters.
              }
              @if (username.errors?.['cannotContainSpace']) {
                Username cannot contain space.
              }
              @if (username.errors?.['shouldBeUnique']) {
                Username is already taken.
              }
            </div>
          }
        </div>
        <div class="mb-3">
          <label class="form-label" for="password">Password</label>
          <input formControlName="password" id="password" type="password" class="form-control" />
        </div>
      </div>
      <div class="mb-3">
        <label class="form-label" for="topic">Topics</label>
        <input
          id="topic"
          class="form-control"
          #topic
          (keyup.enter)="addTopic(topic); $event.preventDefault()"
        />
        <ul class="list-group mt-2">
          @for (t of topics.controls; track t; let i = $index) {
            <li class="list-group-item" (click)="removeTopic(i)">{{ t.value }}</li>
          }
        </ul>
      </div>
      <button class="btn btn-primary" type="submit">Sign Up</button>
    </form>
  `,
})
export class SignupForm {
  private readonly fb = inject(FormBuilder);
  readonly form = this.fb.group({
    account: this.fb.group({
      username: [
        '',
        [Validators.required, Validators.minLength(3), UsernameValidators.cannotContainSpace],
        UsernameValidators.shouldBeUnique,
      ],
      password: ['', Validators.required],
    }),
    topics: this.fb.array<string>([]),
  });

  get username() {
    return this.form.controls.account.controls.username;
  }

  get topics(): FormArray {
    return this.form.controls.topics;
  }

  addTopic(input: HTMLInputElement): void {
    if (!input.value.trim()) return;
    this.topics.push(this.fb.control(input.value.trim()));
    input.value = '';
  }

  removeTopic(index: number): void {
    this.topics.removeAt(index);
  }

  login(): void {
    // no auth server in the lesson: any submit is rejected to show a form-level error
    this.form.setErrors({ invalidLogin: true });
  }
}
