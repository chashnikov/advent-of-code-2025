import * as fs from 'fs'

let lines = fs.readFileSync('inputs/day05-full.txt', 'utf-8').split("\n")
let sep = lines.indexOf("")
let ranges = lines.slice(0, sep).map(l => l.split('-').map(n => parseInt(n)))

let answer = 0
let numbers = lines.slice(sep+1).map(s => parseInt(s));
for (const num of numbers) {
    if (ranges.find(([a, b]) => a <= num && num <= b) != undefined) {
        answer++
    }
}
console.log(answer)