import { Component, input, signal } from '@angular/core';

// Exercise: animate the zippy's body expanding and collapsing.
@Component({
  selector: 'app-zippy',
  template: `
    <div class="border rounded mb-2">
      <button
        type="button"
        class="btn w-100 text-start fw-bold"
        [attr.aria-expanded]="isExpanded()"
        (click)="isExpanded.set(!isExpanded())"
      >
        {{ title() }}
      </button>
      <div class="body" [class.expanded]="isExpanded()" [attr.aria-hidden]="!isExpanded()">
        <div class="inner">
          <div class="p-3"><ng-content /></div>
        </div>
      </div>
    </div>
  `,
  styles: `
    .body {
      display: grid;
      grid-template-rows: 0fr;
      opacity: 0;
      transition:
        grid-template-rows 300ms ease-out,
        opacity 300ms ease-out;
    }
    .body.expanded {
      grid-template-rows: 1fr;
      opacity: 1;
    }
    .inner {
      overflow: hidden;
    }
    @media (prefers-reduced-motion: reduce) {
      .body {
        transition: none;
      }
    }
  `,
})
export class Zippy {
  readonly title = input.required<string>();
  protected readonly isExpanded = signal(false);
}
