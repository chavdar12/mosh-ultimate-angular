import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ARCHIVES } from './archives';

// Exercise (archive, part 1): list archive months linking to /archive/:year/:month.
@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <h2>Archives</h2>
    <ul>
      @for (a of archives; track $index) {
        <li>
          <a [routerLink]="['/archive', a.year, a.month]">{{ a.year }}/{{ a.month }}</a>
        </li>
      }
    </ul>
  `,
})
export class Home {
  protected readonly archives = ARCHIVES;
}
