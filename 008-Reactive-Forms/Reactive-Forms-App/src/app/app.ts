import { Component } from '@angular/core';
import { ChangePassword } from './change-password/change-password';
import { SignupForm } from './signup-form/signup-form';

@Component({
  selector: 'app-root',
  imports: [SignupForm, ChangePassword],
  template: `<h2>Sign Up</h2>
    <app-signup-form />
    <h2 class="mt-4">Change Password</h2>
    <app-change-password />`,
})
export class App {}
