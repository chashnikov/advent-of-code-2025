import * as fs from 'fs'
import {Vector3d} from "./vectors3d";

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

let circuits = Array<number>(n)
for (let i = 0; i < n; i++) {
    circuits[i] = i
}

let step = 0
while (true) {
    let i = distances[step].i;
    let j = distances[step].j;
    step++
    let c1 = circuits[i]
    let c2 = circuits[j]
    let all = true
    for (let k = 0; k < n; k++) {
        if (circuits[k] == c1) {
            circuits[k] = c2
        }
        if (circuits[k] != c2) {
            all = false
        }
    }
    if (all) {
        console.log(points[i].x * points[j].x)
        break
    }
}