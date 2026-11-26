import { Component } from '@angular/core';
import { TodoDashboard } from './todos/todo-dashboard';
import { TodoList } from './todos/todo-list';

@Component({
  selector: 'app-root',
  imports: [TodoDashboard, TodoList],
  template: `<app-todo-dashboard /><app-todo-list />`,
})
export class App {}
