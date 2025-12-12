import * as fs from 'fs';

const lines = fs.readFileSync('inputs/day01-full.txt', 'utf-8').split('\n')
let dial = 50
let answer = 0
for (const line of lines) {
    if (line[0] == 'L') {
        dial -= parseInt(line.slice(1))
    }
    else {
        dial += parseInt(line.slice(1))
    }
    dial = (dial + 100) % 100
    if (dial == 0) {
        answer++
    }
}
console.log(answer)