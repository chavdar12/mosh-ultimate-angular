import { Pipe, PipeTransform } from '@angular/core';

// Lesson code: a custom pipe that shortens text to a word boundary.
@Pipe({ name: 'summary' })
export class SummaryPipe implements PipeTransform {
  transform(value: string | null | undefined, limit = 50): string | null {
    if (!value) return null;
    if (value.length <= limit) return value;
    const cut = value.slice(0, limit);
    return `${cut.slice(0, cut.lastIndexOf(' ') > 0 ? cut.lastIndexOf(' ') : limit)}...`;
  }
}
