import { Component, input, signal } from '@angular/core';

// Exercise: a collapsible panel; the title toggles the projected content.
@Component({
  selector: 'app-zippy',
  template: `
    <div class="border rounded mb-2">
      <button
        type="button"
        class="btn w-100 text-start fw-bold d-flex justify-content-between"
        [attr.aria-expanded]="isExpanded()"
        (click)="isExpanded.set(!isExpanded())"
      >
        {{ title() }} <span aria-hidden="true">{{ isExpanded() ? '▲' : '▼' }}</span>
      </button>
      @if (isExpanded()) {
        <div class="p-3 body"><ng-content /></div>
      }
    </div>
  `,
})
export class Zippy {
  readonly title = input.required<string>();
  protected readonly isExpanded = signal(false);
}
