import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('Directives', () => {
  function setup() {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('adds and removes courses with control flow', () => {
    const { fixture, el } = setup();
    expect(el.querySelectorAll('li:not(.nav-item)').length).toBe(2);
    el.querySelector<HTMLButtonElement>('.add')!.click();
    fixture.detectChanges();
    expect(el.querySelector('.summary')!.textContent).toBe('3 courses');
    el.querySelectorAll<HTMLButtonElement>('li:not(.nav-item) button').forEach((b) => b.click());
    fixture.detectChanges();
    expect(el.querySelector('.summary')!.textContent).toBe('No courses yet');
  });

  it('switches views', () => {
    const { fixture, el } = setup();
    expect(el.querySelector('.view')!.textContent).toBe('Map view');
    el.querySelectorAll<HTMLAnchorElement>('.nav-link')[1].click();
    fixture.detectChanges();
    expect(el.querySelector('.view')!.textContent).toBe('List view');
  });

  it('formats the input on blur', () => {
    const { el } = setup();
    const input = el.querySelector<HTMLInputElement>('input')!;
    input.value = 'mosh';
    input.dispatchEvent(new Event('blur'));
    expect(input.value).toBe('MOSH');
  });

  it('zippy toggles its content', () => {
    const { fixture, el } = setup();
    const zippy = el.querySelector('app-zippy')!;
    expect(zippy.querySelector('.body')).toBeNull();
    zippy.querySelector<HTMLButtonElement>('button')!.click();
    fixture.detectChanges();
    expect(zippy.querySelector('.body')!.textContent).toContain('Shipping details content');
  });
});
