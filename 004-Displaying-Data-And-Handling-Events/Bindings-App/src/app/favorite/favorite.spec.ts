import { TestBed } from '@angular/core/testing';
import { Favorite } from './favorite';

describe('Favorite', () => {
  it('toggles the star on click', () => {
    const fixture = TestBed.createComponent(Favorite);
    fixture.detectChanges();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    expect(button.textContent!.trim()).toBe('☆');
    button.click();
    fixture.detectChanges();
    expect(button.textContent!.trim()).toBe('★');
    expect(button.getAttribute('aria-pressed')).toBe('true');
  });
});
