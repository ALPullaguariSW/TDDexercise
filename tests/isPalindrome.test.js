const { isPalindrome } = require('../src/isPalindrome.js');

describe('isPalindrome', () => {
  test('should return true for empty string', () => {
    expect(isPalindrome('')).toBe(true);
  });

  test('should return true for single character "a"', () => {
    expect(isPalindrome('a')).toBe(true);
  });

  test('should return false for "ab"', () => {
    expect(isPalindrome('ab')).toBe(false);
  });

  test('should return true for "aa"', () => {
    expect(isPalindrome('aa')).toBe(true);
  });

  test('should return true for "Racecar" (case insensitive)', () => {
    expect(isPalindrome('Racecar')).toBe(true);
  });

  test('should return true for "anita lava la tina" (ignore spaces)', () => {
    expect(isPalindrome('anita lava la tina')).toBe(true);
  });
}); 