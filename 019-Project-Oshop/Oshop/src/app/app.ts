import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './core/navbar';

@Component({
  selector: 'app-root',
  imports: [Navbar, RouterOutlet],
  template: `<app-navbar />
    <main class="container"><router-outlet /></main>`,
})
export class App {}
