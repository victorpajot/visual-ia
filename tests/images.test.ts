import { describe, expect, test } from 'vitest';
import { BALL, CRATE, EMPTY, invert, shift, SIZE, WHITE } from '../src/engine/images';

describe('images du fil rouge', () => {
  test('huit lignes de huit pixels, de 0 à 9', () => {
    for (const image of [BALL, CRATE, EMPTY]) {
      expect(image).toHaveLength(SIZE);
      for (const row of image) {
        expect(row).toHaveLength(SIZE);
        expect(row.every((v) => Number.isInteger(v) && v >= 0 && v <= WHITE)).toBe(true);
      }
    }
  });
  test('décaler fait entrer du noir, et ne change pas l’image de départ', () => {
    const moved = shift(CRATE, 1, 1);
    expect(moved[1][1]).toBe(0);
    expect(moved[2][2]).toBe(9);
    expect(moved[7][7]).toBe(9);
    expect(shift(CRATE, -1, 0)[1][0]).toBe(9);
    expect(CRATE[1][1]).toBe(9);
  });
  test('inverser deux fois rend l’image de départ', () => {
    expect(invert(BALL)[0][0]).toBe(9);
    expect(invert(invert(BALL))).toEqual(BALL);
  });
});
