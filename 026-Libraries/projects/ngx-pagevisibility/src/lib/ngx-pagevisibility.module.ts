import { NgModule } from '@angular/core';

import { NgxPageVisibilityDirective } from './ngx-pagevisibility.directive';

/** For NgModule apps; standalone components can import `NgxPageVisibilityDirective` directly. */
@NgModule({
  imports: [NgxPageVisibilityDirective],
  exports: [NgxPageVisibilityDirective],
})
export class NgxPageVisibilityModule {}
