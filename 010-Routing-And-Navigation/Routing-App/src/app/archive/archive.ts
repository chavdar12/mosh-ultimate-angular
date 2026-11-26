import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';

// Exercise (archive, part 2): show the year/month from the route and navigate back programmatically.
@Component({
  selector: 'app-archive',
  template: `
    <h2>Archive for {{ year() }}/{{ month() }}</h2>
    <button type="button" class="btn btn-primary" (click)="viewAll()">View All</button>
  `,
})
export class Archive {
  private readonly router = inject(Router);
  readonly year = input.required<string>();
  readonly month = input.required<string>();

  viewAll(): void {
    this.router.navigate(['/']);
  }
}
