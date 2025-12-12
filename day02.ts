import * as fs from 'fs';

const ranges = fs.readFileSync('inputs/day02-full.txt', 'utf-8').split(',')
let answer = 0
for (const range of ranges) {
    let [min, max] = range.split('-').map(x => parseInt(x))
    for (let i = min; i <= max; i++) {
        const s = i.toString()
        if (s.length % 2 == 0 && s.slice(0, s.length/2) == s.slice(s.length/2)) {
            answer += i
        }
    }
}
console.log(answer)
