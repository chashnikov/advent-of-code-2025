import * as fs from 'fs';

const banks = fs.readFileSync('inputs/day03-full.txt', 'utf-8').split('\n')

let answer = 0

function max(numbers: number[]) {
    return numbers.reduce((a, b) => Math.max(a, b));
}

for (const bank of banks) {
    const ints = bank.split('').map(x => parseInt(x))
    const max1 = max(ints.slice(0, ints.length-1))
    const i1 = ints.indexOf(max1)
    const max2 = max(ints.slice(i1 + 1))
    answer += max1*10+max2
}
console.log(answer)