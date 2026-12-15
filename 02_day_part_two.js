const getParameters = (arr, index) => arr.slice(index + 1, index + 4);

const ADD = (machine) => {
    const { memory } = machine;
    const [para1, para2, para3] = getParameters(machine.memory, machine.ip);

    memory[para3] = memory[para1] + memory[para2];
    machine.ip += 4;

    return machine;
};

const MUL = (machine) => {
    const { memory } = machine;
    const [para1, para2, para3] = getParameters(machine.memory, machine.ip);

    memory[para3] = memory[para1] * memory[para2];
    machine.ip += 4;

    return machine;
};

const HLT = (machine) => {
    machine.isHalted = true;

    return machine;
};

const handleInstruction = (machine) => {
    const instructions = {
        1: ADD,
        2: MUL,
        99: HLT,
    };

    const opcode = machine.memory[machine.ip];
    if (opcode in instructions) return instructions[opcode](machine);

    machine.isHalted = true;
    return machine;
};

const executeMachine = ([...arr]) => {
    let machine = {
        ip: 0,
        memory: arr,
        isHalted: false,
    };

    while (!machine.isHalted) {
        machine = handleInstruction(machine);
    }

    return machine;
};

const input = `1,0,0,3,1,1,2,3,1,3,4,3,1,5,0,3,2,13,1,19,1,19,6,23,1,23,6,27,1,13,27,31,2,13,31,35,1,5,35,39,2,39,13,43,1,10,43,47,2,13,47,51,1,6,51,55,2,55,13,59,1,59,10,63,1,63,10,67,2,10,67,71,1,6,71,75,1,10,75,79,1,79,9,83,2,83,6,87,2,87,9,91,1,5,91,95,1,6,95,99,1,99,9,103,2,10,103,107,1,107,6,111,2,9,111,115,1,5,115,119,1,10,119,123,1,2,123,127,1,127,6,0,99,2,14,0,0`;
const formattedInput = input.split(",").map(Number);

const getNounVerb = (arr) => {
    for (let noun = 0; noun < 100; noun++) {
        for (let verb = 0; verb < 100; verb++) {
            arr[1] = noun;
            arr[2] = verb;

            const { memory } = executeMachine(arr);
            if (memory[0] === 19690720) return [noun, verb];
        }
    }
};

const [noun, verb] = getNounVerb(formattedInput);
console.log(executeMachine(formattedInput));
console.log(noun * 100 + verb);
