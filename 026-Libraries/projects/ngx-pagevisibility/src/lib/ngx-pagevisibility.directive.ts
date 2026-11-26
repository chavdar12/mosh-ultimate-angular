import { Directive, inject } from '@angular/core';
import { outputFromObservable, toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

import { NgxPageVisibilityService } from './ngx-pagevisibility.service';

/** The service's streams as outputs; subscriptions end with the directive. */
@Directive({
  selector: '[ngxPageVisibility]',
  exportAs: 'ngxPageVisibility',
})
export class NgxPageVisibilityDirective {
  private readonly service = inject(NgxPageVisibilityService);
  private readonly visible = toSignal(this.service.changes$.pipe(map((s) => s.visible)), {
    initialValue: this.service.state.visible,
  });

  readonly pageVisibilityChange = outputFromObservable(this.service.changes$);
  readonly pageVisibilityVisible = outputFromObservable(this.service.visible$);
  readonly pageVisibilityHidden = outputFromObservable(this.service.hidden$);

  get isVisible(): boolean {
    return this.visible();
  }
}
