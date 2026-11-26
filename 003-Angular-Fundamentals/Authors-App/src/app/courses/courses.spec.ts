import { TestBed } from '@angular/core/testing';
import { Courses } from './courses';

describe('Courses', () => {
  it('lists the courses from the service', () => {
    const fixture = TestBed.createComponent(Courses);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('li').length).toBe(3);
  });
});
