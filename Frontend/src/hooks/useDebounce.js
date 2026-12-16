import { useState, useEffect } from "react";

const useDebounce = (value, delay = 500) => {

    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {

        // Update the value after the specified delay
        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // Cancel the previous timer when the value changes
        return () => clearTimeout(timer);

    }, [value, delay]);

    return debouncedValue;
};

export default useDebounce;