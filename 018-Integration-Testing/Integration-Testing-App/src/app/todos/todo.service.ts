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

  getTodos(): Observable<Todo[]> {
    return this.http.get<Todo[]>('/api/todos');
  }

  getTodosPromise(): Promise<Todo[]> {
    return new Promise((resolve, reject) =>
      this.getTodos().subscribe({ next: resolve, error: reject }),
    );
  }
}
