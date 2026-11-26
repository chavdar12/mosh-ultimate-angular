import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContactForm } from './contact-form/contact-form';
import { CourseForm } from './course-form/course-form';

async function render<T>(type: new () => T) {
  const fixture = TestBed.createComponent(type);
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture;
}

function type(fixture: ComponentFixture<unknown>, selector: string, value: string) {
  const el = fixture.nativeElement.querySelector(selector) as HTMLInputElement;
  el.value = value;
  el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input'));
  el.dispatchEvent(new Event('blur'));
  fixture.detectChanges();
}

describe('ContactForm', () => {
  it('shows validation errors and disables submit', async () => {
    const fixture = await render(ContactForm);
    type(fixture, '#firstName', 'ab');
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.error')!.textContent).toContain('minimum 3 characters');
    expect(el.querySelector<HTMLButtonElement>('button')!.disabled).toBe(true);
    type(fixture, '#firstName', 'a1c');
    expect(el.querySelector('.error')!.textContent).toContain('only contain letters');
  });

  it('submits the grouped value', async () => {
    const fixture = await render(ContactForm);
    type(fixture, '#firstName', 'Mosh');
    const el: HTMLElement = fixture.nativeElement;
    el.querySelector('form')!.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    expect(JSON.parse(el.querySelector('.submitted')!.textContent!).contact).toEqual({
      firstName: 'Mosh',
    });
  });
});

describe('CourseForm', () => {
  it('needs a name and a category', async () => {
    const fixture = await render(CourseForm);
    const el: HTMLElement = fixture.nativeElement;
    const button = el.querySelector<HTMLButtonElement>('button')!;
    type(fixture, '#name', 'Angular');
    expect(button.disabled).toBe(true);
    const select = el.querySelector<HTMLSelectElement>('#category')!;
    select.selectedIndex = 2;
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(button.disabled).toBe(false);
    el.querySelector('form')!.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    expect(el.querySelector('.created')!.textContent).toBe('Created Angular');
  });
});
