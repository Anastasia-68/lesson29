import { describe, it, expect } from 'vitest';
import { sum, divide } from '../src/math';


describe('math: sum & divide', () => {
it('sum(2,3) returns 5', () => {
expect(sum(2, 3)).toBe(5);
});


it('divide(6,2) returns 3', () => {
expect(divide(6, 2)).toBe(3);
});


it('divide throws on division by zero', () => {
expect(() => divide(1, 0)).toThrow();
// или более конкретно
expect(() => divide(1, 0)).toThrow('Division by zero');
});
});