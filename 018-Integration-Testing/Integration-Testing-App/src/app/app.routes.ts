import { Routes } from '@angular/router';
import { Todos } from './todos/todos';
import { UserDetails } from './user-details/user-details';

export const routes: Routes = [
  { path: 'todos', component: Todos },
  { path: 'users/:id', component: UserDetails },
];
