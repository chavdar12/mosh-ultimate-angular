import { Component, inject } from '@angular/core';
import { AuthorsService } from './authors.service';

// Exercise: show the number of authors as a title, then list them, using an AuthorsService.
@Component({
  selector: 'app-authors',
  template: `
    <h2>{{ authors.length }} Authors</h2>
    <ul>
      @for (author of authors; track author) {
        <li>{{ author }}</li>
      }
    </ul>
  `,
})
export class Authors {
  protected readonly authors = inject(AuthorsService).getAuthors();
}
