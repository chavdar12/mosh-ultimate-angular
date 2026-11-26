import { NgClass, NgStyle } from '@angular/common';
import { Component, signal } from '@angular/core';
import { InputFormat } from './input-format/input-format';
import { Zippy } from './zippy/zippy';

interface Course {
  id: number;
  name: string;
}

// Lesson code: @if / @for / @switch (the modern ngIf / ngFor / ngSwitch), trackBy, ngClass, ngStyle.
@Component({
  selector: 'app-root',
  imports: [NgClass, NgStyle, InputFormat, Zippy],
  template: `
    @if (courses().length > 0) {
      <p class="summary">{{ courses().length }} courses</p>
    } @else {
      <p class="summary">No courses yet</p>
    }
    <ul>
      @for (course of courses(); track course.id; let i = $index, even = $even) {
        <li [ngClass]="{ 'fw-bold': even }">
          {{ i + 1 }}. {{ course.name }}
          <button type="button" class="btn btn-sm btn-link" (click)="remove(course)">Remove</button>
        </li>
      }
    </ul>
    <button type="button" class="btn btn-primary add" (click)="add()">Add</button>

    <ul class="nav nav-pills my-3">
      <li class="nav-item">
        <a
          class="nav-link"
          href="#"
          [class.active]="view() === 'map'"
          (click)="view.set('map'); $event.preventDefault()"
          >Map</a
        >
      </li>
      <li class="nav-item">
        <a
          class="nav-link"
          href="#"
          [class.active]="view() === 'list'"
          (click)="view.set('list'); $event.preventDefault()"
          >List</a
        >
      </li>
    </ul>
    @switch (view()) {
      @case ('map') {
        <div class="view">Map view</div>
      }
      @case ('list') {
        <div class="view">List view</div>
      }
    }

    <p [ngStyle]="{ color: canSave() ? 'green' : 'gray' }">Styled with ngStyle</p>
    <input class="form-control my-3" aria-label="Username" appInputFormat="uppercase" />

    <app-zippy title="Shipping Details">Shipping details content</app-zippy>
    <app-zippy title="Billing Details">Billing details content</app-zippy>
  `,
})
export class App {
  protected readonly courses = signal<Course[]>([
    { id: 1, name: 'course1' },
    { id: 2, name: 'course2' },
  ]);
  protected readonly view = signal<'map' | 'list'>('map');
  protected readonly canSave = signal(true);
  private nextId = 3;

  add(): void {
    this.courses.update((list) => [...list, { id: this.nextId, name: `course${this.nextId++}` }]);
  }

  remove(course: Course): void {
    this.courses.update((list) => list.filter((c) => c !== course));
  }
}
