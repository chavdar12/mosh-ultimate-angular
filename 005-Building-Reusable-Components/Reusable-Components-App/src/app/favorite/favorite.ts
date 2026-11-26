import { Component, model, output } from '@angular/core';

export interface FavoriteChangedEventArgs {
  newValue: boolean;
}

// Lesson code: the favorite star with an input, an output carrying event args, and an alias.
@Component({
  selector: 'app-favorite',
  template: `
    <button
      type="button"
      class="btn btn-link fs-3 p-0"
      [attr.aria-pressed]="isFavorite()"
      aria-label="Favorite"
      (click)="onClick()"
    >
      {{ isFavorite() ? '★' : '☆' }}
    </button>
  `,
})
export class Favorite {
  readonly isFavorite = model(false, { alias: 'is-favorite' });
  readonly change = output<FavoriteChangedEventArgs>();

  onClick(): void {
    this.isFavorite.update((v) => !v);
    this.change.emit({ newValue: this.isFavorite() });
  }
}
