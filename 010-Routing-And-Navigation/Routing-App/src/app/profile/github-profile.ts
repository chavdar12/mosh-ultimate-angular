import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';

// Lesson code: route parameters bound to inputs, programmatic navigation with query params.
@Component({
  selector: 'app-github-profile',
  template: `
    <h2>GitHub Profile</h2>
    <p class="profile">{{ username() }} (id {{ id() }})</p>
    <button type="button" class="btn btn-primary" (click)="submit()">Submit</button>
  `,
})
export class GithubProfile {
  private readonly router = inject(Router);
  readonly id = input.required<string>();
  readonly username = input.required<string>();

  submit(): void {
    this.router.navigate(['/followers'], { queryParams: { page: 1, order: 'newest' } });
  }
}
