import { DOCUMENT, Directive, inject, input, output, signal } from '@angular/core';

export interface NgxFullscreenTransition {
  isFullscreen: boolean;
  element: Element | null;
}

/**
 * Fullscreen API as a directive. `ngxFullscreen` alone targets the whole document;
 * `[ngxFullscreen]="el"` targets that element.
 */
@Directive({
  selector: '[ngxFullscreen]',
  exportAs: 'ngxFullscreen',
  host: {
    '[class.is-fullscreen]': 'isFullscreen',
    '(document:fullscreenchange)': 'onChange()',
  },
})
export class NgxFullscreenDirective {
  private readonly document = inject(DOCUMENT);
  private readonly active = signal(false);
  private lastElement: Element | null = null;

  /** Element to fullscreen; empty (bare attribute) means the whole document. */
  readonly ngxFullscreen = input<Element | ''>('');

  readonly transition = output<NgxFullscreenTransition>();
  readonly errors = output<string>();

  get isFullscreen(): boolean {
    return this.active();
  }

  async enter(element?: Element): Promise<void> {
    const target = element ?? (this.ngxFullscreen() || this.document.documentElement);
    try {
      await target.requestFullscreen();
    } catch (e) {
      this.errors.emit(e instanceof Error ? e.message : String(e));
    }
  }

  async exit(): Promise<void> {
    if (!this.document.fullscreenElement) return;
    try {
      await this.document.exitFullscreen();
    } catch (e) {
      this.errors.emit(e instanceof Error ? e.message : String(e));
    }
  }

  toggle(element?: Element): Promise<void> {
    return this.isFullscreen ? this.exit() : this.enter(element);
  }

  protected onChange(): void {
    const element = this.document.fullscreenElement;
    this.active.set(element !== null);
    if (element) this.lastElement = element;
    // on exit, report the element that was fullscreen
    this.transition.emit({ isFullscreen: element !== null, element: element ?? this.lastElement });
  }
}
