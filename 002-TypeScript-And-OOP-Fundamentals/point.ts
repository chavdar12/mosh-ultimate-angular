// Lesson code: classes, constructors, parameter properties, access modifiers, getters/setters.
export interface Coordinates {
  x: number;
  y: number;
}

export class Point {
  constructor(
    private _x = 0,
    private _y = 0,
  ) {}

  get x(): number {
    return this._x;
  }

  set x(value: number) {
    if (value < 0) throw new Error('x cannot be less than 0');
    this._x = value;
  }

  get y(): number {
    return this._y;
  }

  draw(): string {
    return `X: ${this._x}, Y: ${this._y}`;
  }

  getDistance(other: Coordinates): number {
    return Math.hypot(other.x - this._x, other.y - this._y);
  }
}
