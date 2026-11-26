import { Component } from '@angular/core';
import { ContactForm } from './contact-form/contact-form';
import { CourseForm } from './course-form/course-form';

@Component({
  selector: 'app-root',
  imports: [ContactForm, CourseForm],
  template: `<h2>Contact</h2>
    <app-contact-form />
    <h2 class="mt-4">New Course</h2>
    <app-course-form />`,
})
export class App {}
