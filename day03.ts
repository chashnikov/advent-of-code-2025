import * as fs from 'fs';

const banks = fs.readFileSync('inputs/day03-full.txt', 'utf-8').split('\n')

let answer = 0

function max(numbers: number[]) {
    return numbers.reduce((a, b) => Math.max(a, b));
}

for (const bank of banks) {
    const ints = bank.split('').map(x => parseInt(x))
    let num = 0
    let start = 0
    for (let i = 0; i < 12; i++) {
        const nextMax = max(ints.slice(start, ints.length - 11 + i))
        num = num*10 + nextMax
        start = ints.indexOf(nextMax, start)+1
    }
    answer += num
}
console.log(answer)