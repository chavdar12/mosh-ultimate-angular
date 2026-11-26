import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `<h1>Hello {{ title() }}</h1>
    <p>My first Angular app.</p>`,
})
export class App {
  protected readonly title = signal('Angular');
}
