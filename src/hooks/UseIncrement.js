import { useState } from 'react';

/**
 * 
 * @param {number} initialValue 
 * @returns {[number, function, function]} An array with a number value, a function to increment it and a function to decrement it
 */
export function useIncrement({ base = 0, max = Infinity, min = -Infinity, step = 0 }) {
    const [value, setValue] = useState(base)

    const increment = () => {
        setValue(() => value < max ? value + step : value)
    }

    const decrement = () => {
        setValue(() => value > min ? value - step : value)
    }

    return [value, increment, decrement];
}