export function compute(n: number): number {
  return n < 0 ? 0 : n + 1;
}

export function greet(name: string): string {
  return `Welcome ${name}`;
}

export function getCurrencies(): string[] {
  return ['USD', 'AUD', 'EUR'];
}
