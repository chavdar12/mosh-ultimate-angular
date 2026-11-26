import { Component, OnInit } from '@angular/core';
import { Todo, TodoService } from './todo.service';

@Component({
  selector: 'app-todos',
  template: `
    <ul>
      @for (todo of todos; track todo.id) {
        <li>{{ todo.title }}</li>
      }
    </ul>
  `,
})
export class TodosComponent implements OnInit {
  todos: Todo[] = [];
  message = '';

  // constructor injection so unit tests can pass a fake service
  constructor(private readonly service: TodoService) {}

  ngOnInit(): void {
    this.service.getTodos().subscribe((todos) => (this.todos = todos));
  }

  add(): void {
    this.service.add({ title: '... ' }).subscribe({
      next: (todo) => this.todos.push(todo),
      error: (err: string) => (this.message = err),
    });
  }

  delete(id: number): void {
    if (confirm('Are you sure?')) this.service.delete(id).subscribe();
  }
}
