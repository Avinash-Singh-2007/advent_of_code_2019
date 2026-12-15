const isAdjacentPresent = (str) => {
    for (index = 0; index < 5; index++) {
        if (str[index] === str[index + 1]) return true;
    }

    return false;
};

const isDecreasingPresent = (str) => {
    for (index = 0; index < 5; index++) {
        if (Number(str[index]) > Number(str[index + 1])) return true;
    }

    return false;
};

const noOfValidPass = (start, end) => {
    let count = 0;
    for (let index = start; index <= end; index++) {
        const str = String(index);
        const isAdjacent = isAdjacentPresent(str);
        const isDecreasing = isDecreasingPresent(str);

        if (isAdjacent && !isDecreasing) count++;
    }

    return count;
};

console.log(noOfValidPass(136818, 685979));
