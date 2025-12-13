import * as fs from 'fs'
import {Vector} from "./vectors";

const points =
    fs.readFileSync('inputs/day09-full.txt', 'utf-8')
      .split('\n')
      .map(line => {
          const numbers = line.split(',').map(n => parseInt(n))
          return new Vector(numbers[0], numbers[1])
      })

let answer = 0
for (const p1 of points) {
    for (const p2 of points) {
        answer = Math.max(answer, (Math.abs(p1.x - p2.x)+1) * (Math.abs(p1.y - p2.y)+1))
    }
}
console.log(answer)