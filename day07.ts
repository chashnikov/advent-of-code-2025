import * as fs from 'fs'

let lines = fs.readFileSync('inputs/day07-full.txt', 'utf-8').split('\n')
let timelines : number[] = lines[0].split('').map(c => c == 'S' ? 1 : 0)

for (const line of lines.slice(1)) {
    let nextTimelines = new Array<number>(line.length).fill(0)
    for (let i = 0; i < line.length; i++) {
        if (line[i] == '^') {
            if (timelines[i] > 0) {
                if (i > 0) {
                    nextTimelines[i-1] += timelines[i]
                }
                if (i < line.length - 1) {
                    nextTimelines[i+1] += timelines[i]
                }
            }
        }
        else {
            nextTimelines[i] += timelines[i]
        }
    }
    timelines = nextTimelines
}
let answer = timelines.reduce((a, b) => a + b)
console.log(answer)
