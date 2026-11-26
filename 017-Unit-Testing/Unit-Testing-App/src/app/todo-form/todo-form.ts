import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  imports: [ReactiveFormsModule],
  template: `<form [formGroup]="form">
    <input formControlName="name" /><input formControlName="email" />
  </form>`,
})
export class TodoFormComponent {
  readonly form;

  // constructor injection (not inject()) so the unit test can pass a FormBuilder directly
  constructor(fb: FormBuilder) {
    this.form = fb.group({
      name: ['', Validators.required],
      email: [''],
    });
  }
}
