import { useState } from "react";

const MIN_SIZE = 4;
const MAX_SIZE = 16;

export const useMapPointSize = (initialSize = 10) => {
    const [size, setSize] = useState(initialSize);

    const changeSize = (newSize) => {
        setSize(Math.min(MAX_SIZE, Math.max(MIN_SIZE, newSize)));
    };

    const increase = () => changeSize(size + 1);
    const decrease = () => changeSize(size - 1);

    return {
        size,
        setSize: changeSize,
        increase,
        decrease,
        minSize: MIN_SIZE,
        maxSize: MAX_SIZE,
    };
};