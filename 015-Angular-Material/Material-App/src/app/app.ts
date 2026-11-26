import { Component } from '@angular/core';
import { CourseForm } from './course-form/course-form';

@Component({
  selector: 'app-root',
  imports: [CourseForm],
  template: `<app-course-form />`,
})
export class App {}
