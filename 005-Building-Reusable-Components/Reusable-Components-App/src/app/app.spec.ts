import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('Reusable components', () => {
  function setup() {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('projects heading and body into the panel', () => {
    const { el } = setup();
    expect(el.querySelector('.card-header')!.textContent).toContain('Post title');
    expect(el.querySelector('.card-body app-favorite')).not.toBeNull();
  });

  it('favorite takes its input and emits the new value', () => {
    const { fixture, el } = setup();
    const star = el.querySelector<HTMLButtonElement>('app-favorite button')!;
    expect(star.textContent!.trim()).toBe('★');
    star.click();
    fixture.detectChanges();
    expect(star.textContent!.trim()).toBe('☆');
    expect(el.querySelector('.log')!.textContent).toBe('Favorite changed: false');
  });

  it('like toggles and updates the count', () => {
    const { fixture, el } = setup();
    const like = el.querySelector<HTMLButtonElement>('app-like button')!;
    expect(like.querySelector('.count')!.textContent).toBe('10');
    like.click();
    fixture.detectChanges();
    expect(like.querySelector('.count')!.textContent).toBe('11');
    expect(like.classList).toContain('text-danger');
    like.click();
    fixture.detectChanges();
    expect(like.querySelector('.count')!.textContent).toBe('10');
  });
});
