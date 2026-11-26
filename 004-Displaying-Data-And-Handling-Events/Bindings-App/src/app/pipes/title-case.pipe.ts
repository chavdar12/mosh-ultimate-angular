import { Pipe, PipeTransform } from '@angular/core';

const SMALL_WORDS = new Set(['of', 'the', 'a', 'an', 'and', 'in', 'on', 'to', 'for']);

// Exercise: title-case a string, keeping short words lowercase unless they come first.
@Pipe({ name: 'titleCase' })
export class TitleCasePipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value) return '';
    return value
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .map((word, i) =>
        i > 0 && SMALL_WORDS.has(word) ? word : word[0].toUpperCase() + word.slice(1),
      )
      .join(' ');
  }
}
