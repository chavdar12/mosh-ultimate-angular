import { Directive, ElementRef, inject, input } from '@angular/core';

// Lesson code: a custom attribute directive that formats the input's value on blur.
@Directive({
  selector: '[appInputFormat]',
  host: { '(blur)': 'onBlur()' },
})
export class InputFormat {
  readonly format = input<'lowercase' | 'uppercase'>('lowercase', { alias: 'appInputFormat' });
  private readonly el = inject<ElementRef<HTMLInputElement>>(ElementRef);

  onBlur(): void {
    const value = this.el.nativeElement.value;
    this.el.nativeElement.value =
      this.format() === 'uppercase' ? value.toUpperCase() : value.toLowerCase();
  }
}
