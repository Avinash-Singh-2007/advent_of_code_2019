const getFrequency = (str) => {
    const freq = {};
    for (let i = 0; i < str.length; i++) {
        const key = str[i];
        if (key in freq) freq[key]++;
        else freq[key] = 1;
    }

    return freq;
};

const isDecreasingPresent = (str) => {
    for (i = 0; i < 5; i++) {
        if (Number(str[i]) > Number(str[i + 1])) return true;
    }

    return false;
};

const isAdjacentPresent = (freq) => {
    for (const key in freq) {
        if (freq[key] === 2) return true;
    }

    return false;
};

const noOfValidPass = (start, end) => {
    let count = 0;
    for (let i = start; i <= end; i++) {
        const str = String(i);
        const freq = getFrequency(str);
        const isDecreasing = isDecreasingPresent(str);
        const isAdjacent = isAdjacentPresent(freq);

        if (isAdjacent && !isDecreasing) count++;
    }

    return count;
};

console.log(getFrequency("1111222"));

console.log(noOfValidPass(136818, 685979));
