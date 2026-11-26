import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface Todo {
  id: number;
  title: string;
}

@Injectable({ providedIn: 'root' })
export class TodoService {
  private readonly http = inject(HttpClient);

  add(todo: Partial<Todo>): Observable<Todo> {
    return this.http.post<Todo>('/api/todos', todo);
  }

  getTodos(): Observable<Todo[]> {
    return this.http.get<Todo[]>('/api/todos');
  }

  delete(id: number): Observable<unknown> {
    return this.http.delete(`/api/todos/${id}`);
  }
}
