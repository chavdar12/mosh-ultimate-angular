import { TestBed } from '@angular/core/testing';
import { Todos } from './todos/todos';
import { Zippy } from './zippy/zippy';

describe('Animations', () => {
  it('adds todos with the enter animation and removes them', async () => {
    const fixture = TestBed.createComponent(Todos);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const input = el.querySelector('input')!;
    input.value = 'Learn animations';
    input.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter' }));
    fixture.detectChanges();
    const items = el.querySelectorAll('li');
    expect(items[3].textContent!.trim()).toBe('Learn animations');

    items[0].click();
    fixture.detectChanges();
    await fixture.whenStable();
    expect([...el.querySelectorAll('li')].map((li) => li.textContent!.trim())).not.toContain(
      'Wash the dishes',
    );
  });

  it('zippy toggles its expanded state', () => {
    const fixture = TestBed.createComponent(Zippy);
    fixture.componentRef.setInput('title', 'T');
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const body = el.querySelector('.body')!;
    expect(body.classList).not.toContain('expanded');
    el.querySelector('button')!.click();
    fixture.detectChanges();
    expect(body.classList).toContain('expanded');
    expect(body.getAttribute('aria-hidden')).toBe('false');
  });
});
