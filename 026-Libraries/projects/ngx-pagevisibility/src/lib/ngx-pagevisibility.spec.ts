import { Component, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { NgxPageVisibilityDirective } from './ngx-pagevisibility.directive';
import { NgxPageVisibilityState } from './ngx-pagevisibility.model';
import { NgxPageVisibilityService } from './ngx-pagevisibility.service';

// jsdom keeps the page visible, so fake the browser switching tabs
function setVisibility(state: DocumentVisibilityState) {
  Object.defineProperty(document, 'visibilityState', { value: state, configurable: true });
  document.dispatchEvent(new Event('visibilitychange'));
}

@Component({
  imports: [NgxPageVisibilityDirective],
  template: `
    <div
      ngxPageVisibility
      #pv="ngxPageVisibility"
      (pageVisibilityChange)="log.push(['change', $event])"
      (pageVisibilityVisible)="log.push(['visible', $event])"
      (pageVisibilityHidden)="log.push(['hidden', $event])"
    >
      {{ pv.isVisible ? 'Visible' : 'Hidden' }}
    </div>
  `,
})
class Host {
  readonly pv = viewChild.required<NgxPageVisibilityDirective>('pv');
  log: [string, NgxPageVisibilityState][] = [];
}

describe('NgxPageVisibility', () => {
  beforeEach(() => setVisibility('visible'));

  it('service streams split changes into visible and hidden', () => {
    const service = TestBed.inject(NgxPageVisibilityService);
    const seen: string[] = [];
    service.changes$.subscribe((s) => seen.push(`change:${s.visible}`));
    service.visible$.subscribe(() => seen.push('visible'));
    service.hidden$.subscribe(() => seen.push('hidden'));

    setVisibility('hidden');
    setVisibility('visible');
    expect(seen).toEqual(['change:false', 'hidden', 'change:true', 'visible']);
  });

  it('directive emits outputs and tracks isVisible', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const host = fixture.componentInstance;
    expect(fixture.nativeElement.textContent.trim()).toBe('Visible');

    setVisibility('hidden');
    fixture.detectChanges();
    expect(host.pv().isVisible).toBe(false);
    expect(fixture.nativeElement.textContent.trim()).toBe('Hidden');
    expect(host.log).toEqual([
      ['change', { visible: false }],
      ['hidden', { visible: false }],
    ]);
  });

  it('stops emitting once the directive is destroyed', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const host = fixture.componentInstance;
    fixture.destroy();
    setVisibility('hidden');
    expect(host.log).toEqual([]);
  });
});
