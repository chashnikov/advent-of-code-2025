import * as fs from 'fs';

const lines = fs.readFileSync('inputs/day01-full.txt', 'utf-8').split('\n')
let dial = 50
let answer = 0
for (const line of lines) {
    let prevDial = dial
    if (line[0] == 'L') {
        dial -= parseInt(line.slice(1))
    }
    else {
        dial += parseInt(line.slice(1))
    }
    while (dial > 100) {
        dial -= 100
        answer++
    }
    while (dial < -100) {
        dial += 100
        answer++
    }
    if (dial < 0) {
        if (prevDial != 0) answer++
        dial += 100
    }
    if (dial == 0 || dial == 100) {
        answer++
        dial = 0
    }
}
console.log(answer)