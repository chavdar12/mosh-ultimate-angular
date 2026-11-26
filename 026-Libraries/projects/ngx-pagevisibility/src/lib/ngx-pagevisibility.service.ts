import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Observable, filter, fromEvent, map, share } from 'rxjs';

import { NgxPageVisibilityState } from './ngx-pagevisibility.model';

/** Page Visibility API as Observables. */
@Injectable({ providedIn: 'root' })
export class NgxPageVisibilityService {
  private readonly document = inject(DOCUMENT);

  /** Emits on every `visibilitychange`. */
  readonly changes$: Observable<NgxPageVisibilityState> = fromEvent(
    this.document,
    'visibilitychange',
  ).pipe(
    map(() => this.state),
    share(),
  );

  /** Emits each time the page becomes visible. */
  readonly visible$ = this.changes$.pipe(filter((state) => state.visible));

  /** Emits each time the page becomes hidden. */
  readonly hidden$ = this.changes$.pipe(filter((state) => !state.visible));

  get state(): NgxPageVisibilityState {
    return { visible: this.document.visibilityState === 'visible' };
  }
}
