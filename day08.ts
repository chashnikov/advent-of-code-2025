import * as fs from 'fs'
import {Vector3d} from "./vectors3d";

const steps = 1000
const points = fs.readFileSync('inputs/day08-full.txt', 'utf-8')
    .split('\n')
    .map(line => {
        const numbers = line.split(',').map(n => parseInt(n))
        return new Vector3d(numbers[0], numbers[1], numbers[2])
    })

let n = points.length
let distances : {i: number, j: number, distance: number}[] = []
for (let i = 0; i < n; i++) {
    for (let j = i+1; j < n; j++) {
        distances.push({
            i: i,
            j: j,
            distance: points[i].distanceTo(points[j])
        })
    }
}
distances.sort((a, b) => a.distance - b.distance)

let connections = new Array<Array<boolean>>(n)
for (let i = 0; i < n; i++) {
    connections[i] = new Array<boolean>(n).fill(false)
}
for (let step = 0; step < steps; step++) {
    connections[distances[step].i][distances[step].j] = true
    connections[distances[step].j][distances[step].i] = true
}

let circuits = Array<number>(n).fill(-1)
function go(v: number, current: number) {
    if (circuits[v] != -1) return
    circuits[v] = current
    for (let i = 0; i < n; i++) {
        if (connections[v][i]) go(i, current)
    }
}
let current = 0
for (let i = 0; i < n; i++) {
    if (circuits[i] == -1) {
        go(i, current++)
    }
}

let counts = Array<number>(current-1).fill(0)
for (const circuit of circuits) {
    counts[circuit]++
}
counts.sort((a, b) => b - a)
console.log(counts[0]*counts[1]*counts[2])