import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RealtimeDb } from '../db/realtime-db';

export interface Course {
  name: string;
  isLive: boolean;
}

// Lesson code: read a list in real time, add, update and remove items.
@Component({
  selector: 'app-courses',
  template: `
    <input class="form-control mb-2" aria-label="Course name" #name (keyup.enter)="add(name)" />
    <ul class="list-group">
      @for (course of courses(); track course.key) {
        <li class="list-group-item d-flex justify-content-between">
          <span class="name"
            >{{ course.value.name }}
            @if (course.value.isLive) {
              (live)
            }
          </span>
          <span>
            <button
              type="button"
              class="btn btn-sm btn-outline-secondary update"
              (click)="update(course.key, course.value)"
            >
              Toggle live
            </button>
            <button
              type="button"
              class="btn btn-sm btn-outline-danger remove"
              (click)="remove(course.key)"
            >
              Delete
            </button>
          </span>
        </li>
      }
    </ul>
  `,
})
export class Courses {
  private readonly db = inject(RealtimeDb);
  protected readonly courses = toSignal(this.db.list<Course>('courses'), { initialValue: [] });

  add(input: HTMLInputElement): void {
    if (!input.value.trim()) return;
    this.db.push<Course>('courses', { name: input.value.trim(), isLive: false });
    input.value = '';
  }

  update(key: string, course: Course): void {
    this.db.update<Course>('courses', key, { isLive: !course.isLive });
  }

  remove(key: string): void {
    this.db.remove('courses', key);
  }
}
