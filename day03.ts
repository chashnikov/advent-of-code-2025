import * as fs from 'fs';

const banks = fs.readFileSync('inputs/day03-full.txt', 'utf-8').split('\n')

let answer = 0
for (const bank of banks) {
    const ints = bank.split('').map(x => parseInt(x))
    const max1 = ints.slice(0, ints.length-1).reduce((a, b) => Math.max(a, b))
    const i1 = ints.indexOf(max1)
    const max2 = ints.slice(i1+1).reduce((a, b) => Math.max(a, b))
    answer += max1*10+max2
}
console.log(answer)