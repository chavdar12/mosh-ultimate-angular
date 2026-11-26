import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand bg-light mb-3 px-3">
      <a class="navbar-brand" routerLink="/">Routing</a>
      <ul class="navbar-nav">
        <li class="nav-item">
          <a class="nav-link" routerLink="/followers" routerLinkActive="active">Followers</a>
        </li>
      </ul>
    </nav>
  `,
})
export class Navbar {}
