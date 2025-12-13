import * as fs from 'fs'

let lines = fs.readFileSync('inputs/day05-full.txt', 'utf-8').split("\n")
let sep = lines.indexOf("")
let ends =
    lines.slice(0, sep).map(l => l.split('-'))
        .flatMap(range => [
            { value: parseInt(range[0]), type: 1 },
            { value: parseInt(range[1]), type: -1 },
        ])
        .sort((a, b) =>
            a.value < b.value ? -1
                : a.value > b.value ? 1
                    : b.type - a.type
        )

let answer = 0
let start = 0
let depth = 0
for (const end of ends) {
    if (depth == 0) {
        start = end.value
    }
    depth += end.type
    if (depth == 0) {
        answer += end.value - start + 1
    }
}
console.log(answer)