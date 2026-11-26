import { Component, signal } from '@angular/core';

// Lesson code: animating items in and out of a list. The course used @angular/animations
// triggers; Angular 22 deprecates that package in favour of animate.enter / animate.leave with CSS.
@Component({
  selector: 'app-todos',
  template: `
    <input class="form-control mb-2" aria-label="New todo" #item (keyup.enter)="add(item)" />
    <ul class="list-group">
      @for (todo of items(); track todo) {
        <li
          class="list-group-item"
          animate.enter="fade-in"
          animate.leave="bounce-out-left"
          (click)="remove(todo)"
        >
          {{ todo }}
        </li>
      }
    </ul>
  `,
})
export class Todos {
  protected readonly items = signal([
    'Wash the dishes',
    'Call the accountant',
    'Apply for a car insurance',
  ]);

  add(input: HTMLInputElement): void {
    if (!input.value.trim()) return;
    this.items.update((list) => [...list, input.value.trim()]);
    input.value = '';
  }

  remove(todo: string): void {
    this.items.update((list) => list.filter((t) => t !== todo));
  }
}
