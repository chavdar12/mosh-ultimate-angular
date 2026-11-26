import { Component, OnInit, inject, signal } from '@angular/core';
import { Todo, TodoService } from './todo.service';

@Component({
  selector: 'app-todos',
  template: `
    <ul>
      @for (todo of todos(); track todo.id) {
        <li>{{ todo.title }}</li>
      }
    </ul>
  `,
})
export class Todos implements OnInit {
  private readonly service = inject(TodoService);
  readonly todos = signal<Todo[]>([]);

  async ngOnInit(): Promise<void> {
    this.todos.set(await this.service.getTodosPromise());
  }
}
