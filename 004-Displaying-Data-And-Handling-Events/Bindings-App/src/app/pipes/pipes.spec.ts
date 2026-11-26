import { SummaryPipe } from './summary.pipe';
import { TitleCasePipe } from './title-case.pipe';

describe('TitleCasePipe', () => {
  const pipe = new TitleCasePipe();
  it('capitalises words but keeps small words lowercase', () => {
    expect(pipe.transform('the lord OF the rings')).toBe('The Lord of the Rings');
    expect(pipe.transform('  ')).toBe('');
    expect(pipe.transform(null)).toBe('');
  });
});

describe('SummaryPipe', () => {
  const pipe = new SummaryPipe();
  it('cuts at a word boundary', () => {
    expect(pipe.transform('one two three four', 10)).toBe('one two...');
    expect(pipe.transform('short', 10)).toBe('short');
    expect(pipe.transform('')).toBeNull();
  });
});
