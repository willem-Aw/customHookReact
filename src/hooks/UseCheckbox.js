import { useState } from 'react';


/**
 * This is where the custom hook is defined
 * @param {boolean} initialValue 
 * @returns {[boolean, function]} An array with a boolean value and a function to toggle it
 */
export function useToggle(initialValue = false) {
    const [value, setValue] = useState(initialValue);

    const toggle = () => {
        setValue(!value)
    }

    return [value, toggle];
}