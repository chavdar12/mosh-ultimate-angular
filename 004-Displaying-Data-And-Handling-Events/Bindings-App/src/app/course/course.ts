import { CurrencyPipe, DatePipe, DecimalPipe, UpperCasePipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SummaryPipe } from '../pipes/summary.pipe';
import { TitleCasePipe } from '../pipes/title-case.pipe';

// Lesson code: interpolation, property/attribute/class/style binding, event binding with filtering,
// two-way binding, built-in pipes, a custom pipe, and the title-case exercise.
@Component({
  selector: 'app-course',
  imports: [
    FormsModule,
    UpperCasePipe,
    DecimalPipe,
    CurrencyPipe,
    DatePipe,
    SummaryPipe,
    TitleCasePipe,
  ],
  template: `
    <h2 [textContent]="course.title | uppercase"></h2>
    <table class="table w-auto">
      <tr [attr.aria-label]="'Course stats'">
        <td>{{ course.students | number }} students</td>
        <td>{{ course.rating | number: '1.1-1' }} rating</td>
        <td>{{ course.price | currency: 'AUD' : 'symbol' }}</td>
        <td>{{ course.releaseDate | date: 'shortDate' }}</td>
      </tr>
    </table>
    <p class="summary">{{ text | summary: 20 }}</p>

    <button
      type="button"
      class="btn"
      [class.btn-primary]="active()"
      [style.backgroundColor]="active() ? 'blue' : 'white'"
      (click)="active.set(!active())"
    >
      Save
    </button>

    <input class="form-control my-2" [(ngModel)]="email" (keyup.enter)="onKeyUp()" />
    <p class="submitted">{{ submitted() }}</p>

    <label class="d-block">
      Title-case:
      <input class="form-control" [(ngModel)]="title" />
    </label>
    <p class="title-case">{{ title | titleCase }}</p>
  `,
})
export class Course {
  protected readonly course = {
    title: 'The Complete Angular Course',
    rating: 4.9745,
    students: 30123,
    price: 190.95,
    releaseDate: new Date(2016, 3, 1),
  };
  protected readonly text =
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.';
  protected readonly active = signal(false);
  protected email = 'me@example.com';
  protected readonly submitted = signal('');
  protected title = '';

  onKeyUp(): void {
    this.submitted.set(this.email);
  }
}
