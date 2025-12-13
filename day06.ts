import * as fs from 'fs';
import {transpose} from "./collections";

let lines = fs.readFileSync('inputs/day06-full.txt', 'utf-8').split('\n')
let numbers = transpose(
    lines.slice(0, lines.length - 1).map(x => x.split(' ')
        .filter(y => y != '').map(y => parseInt(y)))
)
let operations = lines[lines.length - 1].split(' ').filter(x => x != '')

let answer =
    numbers
        .map((operands, index) =>
            operands.reduce((a, b) =>
                operations[index] == '+' ? a + b : a * b
            )
        )
        .reduce((a, b) => a + b)
console.log(answer)