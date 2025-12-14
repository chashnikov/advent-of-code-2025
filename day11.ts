import * as fs from 'fs'

let lines = fs.readFileSync('inputs/day11-full.txt', 'utf-8').split('\n');
let outs = new Map<string, Array<string>>()
for (const line of lines) {
    const from = line.slice(0, line.indexOf(":"))
    outs[from] = line.slice(line.indexOf(":")+2).split(" ")
}

type pathsCount = { total: number; dac: number; fft: number; both: number }
let cache = new Map<string, pathsCount>()
function paths(from: string) : pathsCount {
    if (from == "out") return { total: 1, dac: 0, fft: 0, both: 0 }
    if (cache.has(from)) return cache.get(from)!
    const combined = outs[from].map(paths).reduce(function (a: pathsCount, b: pathsCount) {
        return {
            total: a.total + b.total,
            dac: a.dac + b.dac,
            fft: a.fft + b.fft,
            both: a.both + b.both
        }
    }, { total: 0, dac: 0, fft: 0, both: 0})
    let result: pathsCount
    if (from == "dac") {
        result = { total: combined.total, dac: combined.total, fft: combined.fft, both: combined.fft}
    }
    else if (from == "fft") {
        result = { total: combined.total, dac: combined.dac, fft: combined.total, both: combined.dac}
    }
    else result = combined
    cache.set(from, result)
    return result
}

console.log(paths("svr").both)