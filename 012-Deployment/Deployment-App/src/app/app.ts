import { Component } from '@angular/core';
import { environment } from '../environments/environment';

// Lesson code: per-environment settings picked at build time.
@Component({
  selector: 'app-root',
  template: `
    <nav class="navbar px-3 mb-3" [style.backgroundColor]="env.navBarBackgroundColor">
      <span class="navbar-brand text-white">Deployment ({{ env.name }})</span>
    </nav>
    <p class="api">API: {{ env.apiUrl }}</p>
  `,
})
export class App {
  protected readonly env = environment;
}
