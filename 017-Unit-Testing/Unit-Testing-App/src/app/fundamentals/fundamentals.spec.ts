import { compute, getCurrencies, greet } from './fundamentals';

describe('compute', () => {
  it('returns 0 for negative input', () => expect(compute(-1)).toBe(0));
  it('increments non-negative input', () => expect(compute(1)).toBe(2));
});

describe('greet', () => {
  it('includes the name', () => expect(greet('mosh')).toContain('mosh'));
});

describe('getCurrencies', () => {
  it('returns the supported currencies', () => {
    expect(getCurrencies()).toEqual(expect.arrayContaining(['USD', 'AUD', 'EUR']));
  });
});
