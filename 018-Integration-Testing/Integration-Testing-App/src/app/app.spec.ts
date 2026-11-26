import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { RouterLink, RouterOutlet, provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App (routes and links)', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter([])] }));

  it('has a router outlet and a link to todos', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect(fixture.debugElement.query(By.directive(RouterOutlet))).not.toBeNull();
    const link = fixture.debugElement.query(By.directive(RouterLink));
    expect(link.nativeElement.getAttribute('href')).toBe('/todos');
  });

  it('defines the todos route', () => {
    expect(routes.some((r) => r.path === 'todos')).toBe(true);
  });
});
