import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { TodoActions, todosFeature } from '../store/todos.store';

// Exercise: a todo list whose state lives in the store; components only dispatch and select.
@Component({
  selector: 'app-todo-list',
  template: `
    <input class="form-control mb-2" aria-label="New todo" #title (keyup.enter)="add(title)" />
    <ul class="list-group">
      @for (todo of todos(); track todo.id) {
        <li class="list-group-item d-flex justify-content-between">
          <label class="form-check-label">
            <input
              type="checkbox"
              class="form-check-input me-2"
              [checked]="todo.isCompleted"
              (change)="toggle(todo.id)"
            />
            <span [class.text-decoration-line-through]="todo.isCompleted">{{ todo.title }}</span>
          </label>
          <button
            type="button"
            class="btn btn-sm btn-outline-danger remove"
            (click)="remove(todo.id)"
          >
            Remove
          </button>
        </li>
      }
    </ul>
  `,
})
export class TodoList {
  private readonly store = inject(Store);
  protected readonly todos = this.store.selectSignal(todosFeature.selectTodos);

  add(input: HTMLInputElement): void {
    if (!input.value.trim()) return;
    this.store.dispatch(TodoActions.add({ title: input.value.trim() }));
    input.value = '';
  }

  toggle(id: number): void {
    this.store.dispatch(TodoActions.toggle({ id }));
  }

  remove(id: number): void {
    this.store.dispatch(TodoActions.remove({ id }));
  }
}
