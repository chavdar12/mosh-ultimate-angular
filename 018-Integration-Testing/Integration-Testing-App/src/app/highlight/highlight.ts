import { Directive, input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: { '[style.backgroundColor]': 'bgColor() || defaultColor' },
})
export class Highlight {
  readonly bgColor = input('', { alias: 'appHighlight' });
  readonly defaultColor = 'yellow';
}
