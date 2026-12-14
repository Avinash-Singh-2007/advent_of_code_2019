const program_alarm = ([...arr]) => {
    let index = 0;

    while (arr[index] !== 99) {
        const offset1 = arr[index + 1];
        const offset2 = arr[index + 2];
        const offset3 = arr[index + 3];

        switch (arr[index]) {
            case 1:
                arr[offset3] = arr[offset1] + arr[offset2];
                index += 4;
                break;
            case 2:
                arr[offset3] = arr[offset1] * arr[offset2];
                index += 4;
                break;

            default:
                return arr;
        }
    }

    return arr;
};

const input = `1,0,0,3,1,1,2,3,1,3,4,3,1,5,0,3,2,13,1,19,1,19,6,23,1,23,6,27,1,13,27,31,2,13,31,35,1,5,35,39,2,39,13,43,1,10,43,47,2,13,47,51,1,6,51,55,2,55,13,59,1,59,10,63,1,63,10,67,2,10,67,71,1,6,71,75,1,10,75,79,1,79,9,83,2,83,6,87,2,87,9,91,1,5,91,95,1,6,95,99,1,99,9,103,2,10,103,107,1,107,6,111,2,9,111,115,1,5,115,119,1,10,119,123,1,2,123,127,1,127,6,0,99,2,14,0,0`;
const inputArr = input.split(",").map(Number);
inputArr[1] = 20;
inputArr[2] = 3;

const getNounVerb = (inputArr) => {
    for (let i = 0; i < 100; i++) {
        for (let j = 0; j < 100; j++) {
            inputArr[1] = i;
            inputArr[2] = j;

            const program = program_alarm(inputArr);
            if (program[0] === 19690720) return [i, j];
        }
    }
};

const [noun, verb] = getNounVerb(inputArr);
console.log(noun * 100 + verb);
console.log(program_alarm(inputArr));
