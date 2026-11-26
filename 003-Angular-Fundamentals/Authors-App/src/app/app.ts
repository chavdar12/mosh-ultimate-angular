import { Component } from '@angular/core';
import { Authors } from './authors/authors';
import { Courses } from './courses/courses';

@Component({
  selector: 'app-root',
  imports: [Courses, Authors],
  template: `<app-courses /> <app-authors />`,
})
export class App {}
