import { TestBed } from '@angular/core/testing';
import { environment } from '../environments/environment';
import { App } from './app';

describe('App', () => {
  it('shows the environment it was built for', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.api').textContent).toBe(
      `API: ${environment.apiUrl}`,
    );
  });
});
