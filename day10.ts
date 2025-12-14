import * as fs from 'fs'

function parseDiagram(s: string) {
    let pow = 1
    let num = 0
    s.substring(1, s.length-1).split('').forEach(c => {
        if (c == '#') {
            num |= pow
        }
        pow = pow << 1
    })
    return num
}

function parseSwitch(s: string) {
    return s.substring(1, s.length-1).split(',')
        .map(x => 1 << parseInt(x))
        .reduce((a, b) => a | b)
}

function solve(line: string): number {
    let items = line.split(' ')
    let target = parseDiagram(items[0])
    let switches = items.slice(1).filter(x => x.startsWith("(")).map(parseSwitch)
    let min = switches.length
    for (let mask = 1; mask < (1 << switches.length); mask++) {
        let usedSwitches = switches.filter((_, i) => (1 << i & mask) != 0);
        let result = usedSwitches.reduce((a, b) => a ^ b)
        if (result == target && usedSwitches.length < min) {
            min = usedSwitches.length
        }
    }
    return min
}

let lines = fs.readFileSync('inputs/day10-full.txt', 'utf-8').split('\n')
console.log(lines.map(solve).reduce((a, b) => a + b))

