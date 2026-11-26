import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { TodoActions, todosFeature } from '../store/todos.store';

@Component({
  selector: 'app-todo-dashboard',
  imports: [DatePipe],
  template: `
    <p class="total">Total items: {{ total() }}</p>
    <p>Last update: {{ lastUpdate() | date: 'mediumTime' }}</p>
    <button type="button" class="btn btn-secondary clear" (click)="clear()">Delete All</button>
  `,
})
export class TodoDashboard {
  private readonly store = inject(Store);
  protected readonly total = this.store.selectSignal(todosFeature.selectTotal);
  protected readonly lastUpdate = this.store.selectSignal(todosFeature.selectLastUpdate);

  clear(): void {
    this.store.dispatch(TodoActions.clearAll());
  }
}
