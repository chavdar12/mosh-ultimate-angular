import { TestBed } from '@angular/core/testing';
import { Course } from './course';

describe('Course', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Course);
    fixture.detectChanges();
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('formats data with pipes', async () => {
    const { el } = await setup();
    expect(el.querySelector('h2')!.textContent).toBe('THE COMPLETE ANGULAR COURSE');
    expect(el.textContent).toContain('30,123 students');
    expect(el.querySelector('.summary')!.textContent).toBe('Lorem ipsum dolor...');
  });

  it('submits the two-way bound email on enter', async () => {
    const { fixture, el } = await setup();
    const input = el.querySelector('input')!;
    input.value = 'new@example.com';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter' }));
    fixture.detectChanges();
    expect(el.querySelector('.submitted')!.textContent).toBe('new@example.com');
  });

  it('title-cases what is typed', async () => {
    const { fixture, el } = await setup();
    const input = el.querySelectorAll('input')[1];
    input.value = 'war and peace';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(el.querySelector('.title-case')!.textContent).toBe('War and Peace');
  });
});
