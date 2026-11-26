import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Highlight } from './highlight';

@Component({
  imports: [Highlight],
  template: `<p appHighlight="cyan">First</p>
    <p appHighlight>Second</p>`,
})
class Host {}

describe('Highlight directive', () => {
  it('uses the given colour, or yellow by default', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const [first, second] = fixture.nativeElement.querySelectorAll('p');
    expect(first.style.backgroundColor).toBe('cyan');
    expect(second.style.backgroundColor).toBe('yellow');
  });
});
