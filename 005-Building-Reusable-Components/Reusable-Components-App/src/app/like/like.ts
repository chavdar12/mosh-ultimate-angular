import { Component, input, linkedSignal } from '@angular/core';

// Exercise: a heart with a like count; clicking toggles the like and updates the count.
@Component({
  selector: 'app-like',
  template: `
    <button
      type="button"
      class="btn btn-link text-decoration-none p-0"
      [class.text-danger]="active()"
      [attr.aria-pressed]="active()"
      (click)="toggle()"
    >
      ♥ <span class="count">{{ count() }}</span>
    </button>
  `,
})
export class Like {
  readonly likesCount = input(0);
  readonly isActive = input(false);

  protected readonly count = linkedSignal(() => this.likesCount());
  protected readonly active = linkedSignal(() => this.isActive());

  toggle(): void {
    this.count.update((c) => c + (this.active() ? -1 : 1));
    this.active.update((a) => !a);
  }
}
