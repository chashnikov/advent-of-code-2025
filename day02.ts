import * as fs from 'fs';

const ranges = fs.readFileSync('inputs/day02-full.txt', 'utf-8').split(',')
let answer = 0
for (const range of ranges) {
    let [min, max] = range.split('-').map(x => parseInt(x))
    for (let i = min; i <= max; i++) {
        const s = i.toString()
        for (let j = 1; j <= s.length/2; j++) {
            if (s == s.slice(0, j).repeat(s.length/j)) {
                answer += i
                break
            }
        }
    }
}
console.log(answer)
