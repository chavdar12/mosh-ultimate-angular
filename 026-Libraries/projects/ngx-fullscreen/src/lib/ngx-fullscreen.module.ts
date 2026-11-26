import { NgModule } from '@angular/core';

import { NgxFullscreenDirective } from './ngx-fullscreen.directive';

/** For NgModule apps; standalone components can import `NgxFullscreenDirective` directly. */
@NgModule({
  imports: [NgxFullscreenDirective],
  exports: [NgxFullscreenDirective],
})
export class NgxFullscreenModule {}
