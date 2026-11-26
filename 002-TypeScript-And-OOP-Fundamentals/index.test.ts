import assert from 'node:assert/strict';
import { test } from 'node:test';

import { LikeComponent } from './like.component.js';
import { Point } from './point.js';

test('point draws, measures and validates its setter', () => {
  const p = new Point(1, 2);
  assert.equal(p.draw(), 'X: 1, Y: 2');
  assert.equal(new Point().getDistance({ x: 3, y: 4 }), 5);
  p.x = 10;
  assert.equal(p.x, 10);
  assert.throws(() => (p.x = -1), /less than 0/);
});

test('like component toggles the like and count', () => {
  const like = new LikeComponent(10, true);
  like.onClick();
  assert.deepEqual([like.likesCount, like.isSelected], [9, false]);
  like.onClick();
  assert.deepEqual([like.likesCount, like.isSelected], [10, true]);
});
