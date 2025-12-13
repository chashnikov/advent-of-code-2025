import * as fs from 'fs';
import {directions8, Vector} from "./vectors";

const rows = fs.readFileSync('inputs/day04-full.txt', 'utf-8').split('\n')
let answer = 0
for (let y = 0; y < rows.length; y++) {
    for (let x = 0; x < rows[y].length; x++) {
        if (rows[y][x] == '@') {
            const p = new Vector(x, y)
            if (directions8.map(d => p.plus(d))
                .filter(p => p.getFrom(rows) == "@")
                .length < 4) {
                answer++
            }
        }
    }
}
console.log(answer)
