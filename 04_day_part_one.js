const isAdjacentPresent = (str) => {
    for (i = 0; i < 5; i++) {
        if (str[i] === str[i + 1]) return true;
    }

    return false;
};

const isDecreasingPresent = (str) => {
    for (i = 0; i < 5; i++) {
        if (Number(str[i]) > Number(str[i + 1])) return true;
    }

    return false;
};

const noOfValidPass = (start, end) => {
    let count = 0;
    for (let i = start; i <= end; i++) {
        const str = String(i);
        const isAdjacent = isAdjacentPresent(str);
        const isDecreasing = isDecreasingPresent(str);

        if (isAdjacent && !isDecreasing) count++;
    }

    return count;
};

console.log(noOfValidPass(136818, 685979));
