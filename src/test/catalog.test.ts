import { describe, it, expect } from 'vitest';
import { searchTitles } from '../lib/catalog';
describe('Title search', () => {
 it('finds a title regardless of capitalization or surrounding spaces', () => {
  expect(searchTitles('  fALLOUT ' ).map(t => t.name)).toEqual(['Fallout']);
 });
 it('returns no matches for a title outside the demo catalog', () => {
  expect(searchTitles('a title that does not exist')).toEqual([]);
 });
});
