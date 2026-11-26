import { TestBed } from '@angular/core/testing';
import { Authors } from './authors';
import { AuthorsService } from './authors.service';

describe('Authors', () => {
  it('shows the count and every author from the service', () => {
    TestBed.overrideProvider(AuthorsService, { useValue: { getAuthors: () => ['Ann', 'Bob'] } });
    const fixture = TestBed.createComponent(Authors);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('h2')!.textContent).toBe('2 Authors');
    expect([...el.querySelectorAll('li')].map((li) => li.textContent)).toEqual(['Ann', 'Bob']);
  });
});
