import { Component } from '@angular/core';
import { Courses } from './courses/courses';

@Component({
  selector: 'app-root',
  imports: [Courses],
  template: `<h2>Courses</h2>
    <app-courses />`,
})
export class App {}
