import * as fs from 'fs';
import {transpose} from "./collections";

let lines = fs.readFileSync('inputs/day06-full.txt', 'utf-8').split('\n')
let maxSize = lines.reduce((a, b) => Math.max(a, b.length), 0)

let numberStrings = transpose(
    lines.slice(0, lines.length - 1).map(x => (x + ' '.repeat(maxSize - x.length)).split(''))
).map(
     column => column.filter(c => c != ' ').join('')
)

let operations = lines[lines.length - 1].split(' ').filter(x => x != '')

let answer = 0
let operands : number[] = []
let index = 0
numberStrings.push('')
for (const numberString of numberStrings) {
    if (numberString == '') {
        answer += operands.reduce((a, b) =>
            operations[index] == '+' ? a + b : a * b
        )
        index++
        operands = []
    }
    else {
        operands.push(parseInt(numberString))
    }
}
console.log(answer)