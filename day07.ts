import * as fs from 'fs'

let lines = fs.readFileSync('inputs/day07-full.txt', 'utf-8').split('\n')
let tachyons = lines[0].split('').map(c => c == 'S')

let answer = 0
for (const line of lines.slice(1)) {
    let nextTachyons = new Array<boolean>(line.length).fill(false)
    for (let i = 0; i < line.length; i++) {
        if (line[i] == '^') {
            if (tachyons[i]) {
                answer++
                if (i > 0) {
                    nextTachyons[i-1] = true
                }
                if (i < line.length - 1) {
                    nextTachyons[i+1] = true
                }
            }
        }
        else {
            nextTachyons[i] ||= tachyons[i]
        }
    }
    tachyons = nextTachyons
}
console.log(answer)
