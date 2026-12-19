import { describe, expect, it } from 'vitest';
import { nextFocusIndex } from '@/lib/tv-navigation';
const box = (left: number, top: number) => ({ left, top, width: 100, height: 40 });
describe('Fire TV remote focus', () => {
  it('moves right along a shelf rather than jumping to another row', () => {
    expect(nextFocusIndex(box(0, 0), [box(10, 80), box(120, 0), box(-120, 0)], 'ArrowRight')).toBe(1);
  });
  it('moves left to the previous control', () => {
    expect(nextFocusIndex(box(120, 0), [box(240, 0), box(0, 0)], 'ArrowLeft')).toBe(1);
  });
  it('moves down to an aligned control', () => {
    expect(nextFocusIndex(box(0, 0), [box(200, 60), box(0, 100)], 'ArrowDown')).toBe(1);
  });
  it('moves up to an aligned control', () => {
    expect(nextFocusIndex(box(0, 100), [box(0, 0), box(0, 200)], 'ArrowUp')).toBe(0);
  });
  it('stays put at the edge instead of wrapping unexpectedly', () => {
    expect(nextFocusIndex(box(0, 0), [box(120, 0)], 'ArrowLeft')).toBe(-1);
  });
});
