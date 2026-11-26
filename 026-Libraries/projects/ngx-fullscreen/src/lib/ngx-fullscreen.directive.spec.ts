import { Component, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { NgxFullscreenDirective, NgxFullscreenTransition } from './ngx-fullscreen.directive';

@Component({
  imports: [NgxFullscreenDirective],
  template: `
    <video
      #video
      [ngxFullscreen]="video"
      #fs="ngxFullscreen"
      (transition)="changes.push($event)"
    ></video>
    <div ngxFullscreen #page="ngxFullscreen" (errors)="errors.push($event)"></div>
  `,
})
class Host {
  readonly fs = viewChild.required<NgxFullscreenDirective>('fs');
  readonly page = viewChild.required<NgxFullscreenDirective>('page');
  changes: NgxFullscreenTransition[] = [];
  errors: string[] = [];
}

// jsdom has no Fullscreen API, so fake the browser side of it
function setFullscreenElement(element: Element | null) {
  Object.defineProperty(document, 'fullscreenElement', { value: element, configurable: true });
  document.dispatchEvent(new Event('fullscreenchange'));
}

describe('NgxFullscreenDirective', () => {
  beforeEach(() => {
    Element.prototype.requestFullscreen = vi.fn(function (this: Element) {
      setFullscreenElement(this);
      return Promise.resolve();
    });
    document.exitFullscreen = vi.fn(() => {
      setFullscreenElement(null);
      return Promise.resolve();
    });
    setFullscreenElement(null);
  });

  function setup() {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    return {
      fixture,
      host: fixture.componentInstance,
      video: fixture.nativeElement.querySelector('video'),
    };
  }

  it('enters fullscreen on its element, sets the class and emits a transition', async () => {
    const { fixture, host, video } = setup();
    await host.fs().enter();
    fixture.detectChanges();
    expect(host.fs().isFullscreen).toBe(true);
    expect(video.classList).toContain('is-fullscreen');
    expect(host.changes).toEqual([{ isFullscreen: true, element: video }]);
  });

  it('exits and reports the element that was fullscreen', async () => {
    const { host, video } = setup();
    await host.fs().enter();
    await host.fs().exit();
    expect(host.fs().isFullscreen).toBe(false);
    expect(host.changes.at(-1)).toEqual({ isFullscreen: false, element: video });
  });

  it('toggles, and a bare attribute targets the whole document', async () => {
    const { host } = setup();
    await host.page().toggle();
    expect(document.fullscreenElement).toBe(document.documentElement);
    await host.page().toggle();
    expect(document.fullscreenElement).toBeNull();
  });

  it('accepts a dynamic element', async () => {
    const { host } = setup();
    const other = document.createElement('section');
    await host.fs().enter(other);
    expect(document.fullscreenElement).toBe(other);
  });

  it('emits browser errors instead of throwing', async () => {
    const { host } = setup();
    Element.prototype.requestFullscreen = vi.fn(() =>
      Promise.reject(new TypeError("Failed to execute 'requestFullscreen' on 'Element'")),
    );
    await host.page().enter();
    expect(host.errors).toEqual(["Failed to execute 'requestFullscreen' on 'Element'"]);
  });
});
