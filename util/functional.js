/**
 * Utility functions for functional programming.
 */
module.exports = {
    /**
     * Identity function that returns the input as is.
     * @param {any} x Input value
     * @returns The same input value
     */
    identity: (x) => x,

    /**
     * Compose multiple functions from right to left.
     * @param  {...Function} fs Functions to compose
     * @returns A function that is the composition of the input functions
     */
    compose: (...fs) => (x) => fs.reduceRight((v, f) => f(v), x),

    /**
     * Head function that returns the first element of an array.
     * @param {Array} xs Input array
     * @returns The first element of the array
     */
    head: (xs) => Array.isArray(xs) && xs.length > 0 ? xs[0] : undefined,

    /**
     * Map function that applies a function to each element of an array.
     * @param {Function} f Function to apply
     * @returns A function that takes an array and returns a new array with the function applied to each element
     */
    map: (f) => (xs) => Array.isArray(xs) ? arr.map(f) : [],

    /**
     * Any function that checks if any element in an array satisfies a predicate.
     * @param {Function} predicate Predicate function to test each element
     * @returns A function that takes an array and returns true if any element satisfies the predicate, false otherwise
     */
    any: (predicate) => (xs) => Array.isArray(xs) ? xs.some(predicate) : false,

    /**
     * Element function that checks if an element is in an array.
     * @param {any} element Element to check for
     * @returns A function that takes an array and returns true if the element is in the array, false otherwise
     */
    elem: (element) => (xs) => Array.isArray(xs) ? xs.includes(element) : false
};