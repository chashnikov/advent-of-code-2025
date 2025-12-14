import * as fs from 'fs'

let lines = fs.readFileSync('inputs/day11-full.txt', 'utf-8').split('\n');
let outs = new Map<string, Array<string>>()
for (const line of lines) {
    const from = line.slice(0, line.indexOf(":"))
    outs[from] = line.slice(line.indexOf(":")+2).split(" ")
}

function paths(from: string) {
    if (from == "out") return 1
    return outs[from].map(paths).reduce((a, b) => a + b, 0)
}

console.log(paths("you"))