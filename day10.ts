import * as fs from 'fs'

function parseSwitch(s: string) {
    return s.substring(1, s.length-1).split(',')
        .map(x => 1 << parseInt(x))
        .reduce((a, b) => a | b)
}

function numBits(n: number): number {
    let count = 0
    while (n != 0) {
        if ((n & 1) != 0) count++
        n >>= 1
    }
    return count
}

function solve(line: string): number {
    let items = line.split(' ')
    let switches = items.slice(1, items.length - 1).map(parseSwitch)
    let targetString = items[items.length - 1];
    let target = targetString.slice(1, targetString.length-1).split(',').map(x => parseInt(x))

    let masks = Array<number>(1 << target.length).fill(-1)
    let masksUsedSwitches = Array<number>(1 << target.length).fill(switches.length+1)
    for (let mask = 1; mask < (1 << switches.length); mask++) {
        let usedSwitches = switches.filter((_, i) => (1 << i & mask) != 0);
        let result = usedSwitches.reduce((a, b) => a ^ b)
        if (masks[result] == -1 || usedSwitches.length < masksUsedSwitches[result]) {
            masks[result] = mask
            masksUsedSwitches[result] = usedSwitches.length
        }
    }

    let multiplier = 1
    let result = new Array<number>(switches.length).fill(0)
    while (target.some(x => x > 0)) {
        let oddTargets =
            target.map((x, i) => (x & 1) != 0 ? 1 << i : 0)
                  .reduce((a, b) => a | b)
        if (oddTargets != 0) {
            let currentMask = masks[oddTargets];
            if (currentMask == -1) {
                console.log("Cannot find mask for", target, "initial target", targetString)
                break
            }
            for (let i = 0; i < switches.length; i++) {
                if ((currentMask & (1 << i)) != 0) {
                    result[i] += multiplier
                    for (let j = 0; j < target.length; j++) {
                        if ((switches[i] & (1 << j)) != 0) {
                            target[j]--
                        }
                    }
                }
            }
        }
        multiplier <<= 1
        target = target.map(x => x >> 1)
    }

    let replacements = Array<{from: number, to: number, diff: number}>(0)
    for (let mask = 1; mask < (1 << switches.length); mask++) {
        let usedSwitches = switches.filter((_, i) => (1 << i & mask) != 0);
        let result = usedSwitches.reduce((a, b) => a ^ b)
        if (usedSwitches.length > masksUsedSwitches[result]) {
            let targets1 = Array<number>(target.length).fill(0)
            let targets2 = Array<number>(target.length).fill(0)
            for (let j = 0; j < switches.length; j++) {
                if (mask & (1 << j)) {
                    for (let k = 0; k < target.length; k++) {
                        if ((switches[j] & (1 << k)) != 0) targets1[k]++;
                    }
                }
                if (masks[result] & (1 << j)) {
                    for (let k = 0; k < target.length; k++) {
                        if ((switches[j] & (1 << k)) != 0) targets2[k]++;
                    }
                }
            }
            if (targets1.every((x, i) => x == targets2[i])) {
                replacements.push({ from: mask, to: masks[result], diff: numBits(mask) - numBits(masks[result]) })
            }
        }
    }
    replacements.sort((a, b) => a.diff - b.diff)

    let reduced = true
    while (reduced) {
        reduced = false
        for (let i = 0; i < replacements.length; i++) {
            let {from, to, diff} = replacements[i]
            if (result.every((x, j) => x > 0 || (from & (1 << j)) == 0)) {
                for (let j = 0; j < result.length; j++) {
                    if ((to & (1 << j)) != 0) {
                        result[j]++
                    }
                    if ((from & (1 << j)) != 0) {
                        result[j]--
                    }
                }
                reduced = true
                break
            }
        }
    }

    return result.reduce((a, b) => a + b)
}

let lines = fs.readFileSync('inputs/day10-full.txt', 'utf-8').split('\n')
console.log(lines.map(solve).reduce((a, b) => a + b))

