import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('renders the title', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h1').textContent).toBe('Hello Angular');
  });
});
