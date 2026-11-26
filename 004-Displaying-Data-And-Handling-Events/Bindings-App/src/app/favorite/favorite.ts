import { Component, signal } from '@angular/core';

// Exercise: a star that toggles between empty and filled when clicked.
@Component({
  selector: 'app-favorite',
  template: `
    <button
      type="button"
      class="btn btn-link fs-3 p-0"
      [attr.aria-pressed]="isFavorite()"
      [attr.aria-label]="isFavorite() ? 'Remove from favorites' : 'Add to favorites'"
      (click)="toggle()"
    >
      {{ isFavorite() ? '★' : '☆' }}
    </button>
  `,
})
export class Favorite {
  readonly isFavorite = signal(false);

  toggle(): void {
    this.isFavorite.update((v) => !v);
  }
}
