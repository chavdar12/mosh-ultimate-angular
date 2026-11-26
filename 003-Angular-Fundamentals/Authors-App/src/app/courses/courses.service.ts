import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CoursesService {
  getCourses(): string[] {
    return ['course1', 'course2', 'course3'];
  }
}
