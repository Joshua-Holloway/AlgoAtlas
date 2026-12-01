import { describe, expect, test } from 'vitest';
import { linearSearch } from './linearSearch';

describe('linear search', () => {
    test('normal', () => {
        expect(linearSearch([4, 8, 12, 16], 12)).toBe(2);
    });

    test('last element', () => {
        expect(linearSearch([4, 8, 12, 16], 16)).toBe(3);
    });

    test('first element', () => {
        expect(linearSearch([4, 8, 12, 16], 4)).toBe(0);
    });

    test('absent', () => {
        expect(linearSearch([4, 8, 12, 16], 20)).toBe(-1);
    });

    test('empty list', () => {
        expect(linearSearch([], 5)).toBe(-1);
    });

    test('single element', () => {
        expect(linearSearch([7], 7)).toBe(0);
    });

    test('single non-match', () => {
        expect(linearSearch([7], 8)).toBe(-1);
    });

    test('duplicates', () => {
        expect(linearSearch([3, 5, 3, 8, 3], 3)).toBe(0);
    });

    test('negative values', () => {
        expect(linearSearch([-8, -3, 0, 5], -3)).toBe(1);
    });

    test('unsorted', () => {
        expect(linearSearch([9, 2, 7, 1], 7)).toBe(2);
    });

    test('leaves the input array unchanged for unsuccessful search', () => {
        const numbers = [4, 8, 12, 16];
        const snapshot = [...numbers];

        linearSearch(numbers, 7);

        expect(numbers).toEqual(snapshot);
    });

    test('leaves the input array unchanged for successful search', () => {
        const numbers = [4, 8, 12, 16];
        const snapshot = [...numbers];

        linearSearch(numbers, 16);

        expect(numbers).toEqual(snapshot);
    });

    test('records comparisons until the target is found', () => {
        const comparisons: number[] = []

        const result = linearSearch([4, 8, 12, 16], 12, (index) => {
            comparisons.push(index)
        })

        expect(result).toBe(2)
        expect(comparisons).toEqual([0, 1, 2])
    })
});