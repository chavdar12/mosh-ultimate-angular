import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PasswordValidators } from './password.validators';

// Exercise: change password. The old password must be valid (async), the new one is required,
// and the confirmation must match it (a group validator).
@Component({
  selector: 'app-change-password',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="save()" novalidate>
      <div class="mb-3">
        <label class="form-label" for="oldPassword">Old Password</label>
        <input
          formControlName="oldPassword"
          id="oldPassword"
          type="password"
          class="form-control"
        />
        @if (form.controls.oldPassword.touched && form.controls.oldPassword.invalid) {
          <div class="alert alert-danger error old">
            @if (form.controls.oldPassword.errors?.['required']) {
              Old password is required.
            }
            @if (form.controls.oldPassword.errors?.['invalidOldPassword']) {
              Old password is not valid.
            }
          </div>
        }
      </div>
      <div class="mb-3">
        <label class="form-label" for="newPassword">New Password</label>
        <input
          formControlName="newPassword"
          id="newPassword"
          type="password"
          class="form-control"
        />
      </div>
      <div class="mb-3">
        <label class="form-label" for="confirmPassword">Confirm Password</label>
        <input
          formControlName="confirmPassword"
          id="confirmPassword"
          type="password"
          class="form-control"
        />
        @if (form.controls.confirmPassword.touched && form.errors?.['passwordsShouldMatch']) {
          <div class="alert alert-danger error match">Passwords do not match.</div>
        }
      </div>
      <button class="btn btn-primary" [disabled]="form.invalid || form.pending">
        Change Password
      </button>
    </form>
    @if (saved()) {
      <p class="saved">Password changed.</p>
    }
  `,
})
export class ChangePassword {
  private readonly fb = inject(FormBuilder);
  readonly form = this.fb.nonNullable.group(
    {
      oldPassword: ['', Validators.required, PasswordValidators.validOldPassword],
      newPassword: ['', Validators.required],
      confirmPassword: ['', Validators.required],
    },
    { validators: PasswordValidators.passwordsShouldMatch },
  );
  protected readonly saved = signal(false);

  save(): void {
    if (this.form.valid) this.saved.set(true);
  }
}
