import { Component } from '@angular/core';

// Lesson code: content projection with named slots.
@Component({
  selector: 'app-panel',
  template: `
    <div class="card mb-3">
      <div class="card-header"><ng-content select=".heading" /></div>
      <div class="card-body"><ng-content select=".body" /></div>
    </div>
  `,
})
export class Panel {}
