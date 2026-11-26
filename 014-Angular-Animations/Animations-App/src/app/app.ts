import { Component } from '@angular/core';
import { Todos } from './todos/todos';
import { Zippy } from './zippy/zippy';

@Component({
  selector: 'app-root',
  imports: [Todos, Zippy],
  template: `<h2>Todos</h2>
    <app-todos />
    <h2 class="mt-4">Zippy</h2>
    <app-zippy title="Shipping Details">Shipping details content</app-zippy>`,
})
export class App {}
