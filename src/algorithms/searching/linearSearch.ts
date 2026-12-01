/**
 * Searches for a target number in an array sequentially from start to finish.
 *
 * @param arr - The read-only array of numbers to search through.
 * @param target - The number to find.
 * @param onCompare - Optional callback for recording comparisons.
 * @returns The index of the first occurrence of `target`, or `-1` if it is not found.
 *
 * @example
 * ```ts
 * linearSearch([4, 8, 12, 16], 12); // returns 2
 * linearSearch([4, 8, 12, 16], 20); // returns -1
 * ```
 */

export function linearSearch(
    arr: readonly number[], 
    target: number,
    onCompare?: (index: number) => void
): number {
    for( let i = 0; i < arr.length; i++ ) {
        onCompare?.(i)
        
        if (arr[i] === target){
            return i; //target found, returns index at which target is first found
        }
    }
    return -1; //target not in the array
}