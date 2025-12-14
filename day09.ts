import * as fs from 'fs'
import {Vector} from "./vectors";

const points =
    fs.readFileSync('inputs/day09-full.txt', 'utf-8')
      .split('\n')
      .map(line => {
          const numbers = line.split(',').map(n => parseInt(n))
          return new Vector(numbers[0], numbers[1])
      })

let angle = 0
let outside = Array<Vector>(0)
let inside = Array<Array<Vector>>(points.length)
for (let i = 0; i < points.length; i++) {
    let p1 = points[(i-1+points.length)%points.length]
    let p2 = points[i]
    let p3 = points[(i+1)%points.length]
    let p12 = p2.minus(p1).signum()
    let p23 = p3.minus(p2).signum()
    if (p12.vectorProduct(p23) > 0) {
        inside[i] = [p2.plus(p23).minus(p12)]
        angle++
    }
    else {
        inside[i] = [
            p2.plus(p23).plus(p12),
            p2.minus(p23).plus(p12),
            p2.minus(p23).minus(p12),
        ]
        angle--
    }
    let out = p12.turnLeft()
    outside.push(p1.plus(p12).plus(out))
    outside.push(p1.plus(p12.multiply(p2.minus(p1).taxiLength()-1)).plus(out))
    let xMin = Math.min(p1.x, p2.x)
    let xMax = Math.max(p1.x, p2.x)
    let yMin = Math.min(p1.y, p2.y)
    let yMax = Math.max(p1.y, p2.y)
    for (let j = 0; j < points.length; j++) {
        if (p1.x == p2.x && yMin < points[j].y && points[j].y < yMax) {
            outside.push(new Vector(p1.x, points[j].y).plus(out))
        }
        if (p1.y == p2.y && xMin < points[j].x && points[j].x < xMax) {
            outside.push(new Vector(points[j].x, p1.y).plus(out))
        }
    }
}
console.log("Angle", angle)

let checkInside = points.concat(outside)
let answer = 0
for (let i = 0; i < points.length-1; i++) {
    if (i > 0 && (points[i-1].x == points[i].x && points[i].x == points[i+1].x
                || points[i-1].y == points[i].y && points[i].y == points[i+1].y)) {
        console.log("Straight", points[i-1], points[i], points[i+1])
    }

    for (let j = i+1; j < points.length; j++) {
        let p1 = new Vector(Math.min(points[i].x, points[j].x), Math.min(points[i].y, points[j].y))
        let p2 = new Vector(Math.max(points[i].x, points[j].x), Math.max(points[i].y, points[j].y))
        if (j != i+1 && !(i == 0 && j == points.length-1) && (p2.x - p1.x <= 1 || p2.y - p1.y <= 1)) {
            console.log("Too near", i, points[i], j, points[j])
        }
        let area = (p2.x - p1.x + 1) * (p2.y - p1.y + 1);
        if (area > answer) {
            if (checkInside.every(p => p.x <= p1.x || p.x >= p2.x || p.y <= p1.y || p.y >= p2.y)
                && inside[i].some(p => p1.x <= p.x && p.x <= p2.x && p1.y <= p.y && p.y <= p2.y)
                && inside[j].some(p => p1.x <= p.x && p.x <= p2.x && p1.y <= p.y && p.y <= p2.y)) {
                answer = area
            }
        }
    }
}
console.log(answer)