import { TestBed } from '@angular/core/testing';
import { RealtimeDb } from '../db/realtime-db';
import { Courses } from './courses';

describe('Real-time courses', () => {
  beforeEach(() => localStorage.clear());

  function setup() {
    const fixture = TestBed.createComponent(Courses);
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('adds, updates and removes courses', () => {
    const { fixture, el } = setup();
    const input = el.querySelector('input')!;
    input.value = 'Angular';
    input.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter' }));
    fixture.detectChanges();
    expect(el.querySelector('.name')!.textContent!.trim()).toBe('Angular');

    el.querySelector<HTMLButtonElement>('.update')!.click();
    fixture.detectChanges();
    expect(el.querySelector('.name')!.textContent).toContain('(live)');

    el.querySelector<HTMLButtonElement>('.remove')!.click();
    fixture.detectChanges();
    expect(el.querySelectorAll('li').length).toBe(0);
  });

  it('updates live when the data changes elsewhere (another tab)', () => {
    const { fixture, el } = setup();
    localStorage.setItem(
      'db:courses',
      JSON.stringify({ k1: { name: 'From another tab', isLive: false } }),
    );
    dispatchEvent(new StorageEvent('storage', { key: 'db:courses' }));
    fixture.detectChanges();
    expect(el.querySelector('.name')!.textContent!.trim()).toBe('From another tab');
    expect(TestBed.inject(RealtimeDb)).toBeTruthy();
  });
});
