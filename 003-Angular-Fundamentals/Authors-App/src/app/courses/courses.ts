import { Component, inject } from '@angular/core';
import { CoursesService } from './courses.service';

// Lesson code: a component whose data comes from an injected service.
@Component({
  selector: 'app-courses',
  template: `
    <h2>{{ title }}</h2>
    <ul>
      @for (course of courses; track course) {
        <li>{{ course }}</li>
      }
    </ul>
  `,
})
export class Courses {
  protected readonly title = 'List of courses';
  protected readonly courses = inject(CoursesService).getCourses();
}
