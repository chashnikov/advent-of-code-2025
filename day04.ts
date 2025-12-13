import * as fs from 'fs';
import {directions8, Vector} from "./vectors";

const rows = fs.readFileSync('inputs/day04-full.txt', 'utf-8').split('\n')
let answer = 0
for (let i = 0; i < rows.length; i++) {
    for (let j = 0; j < rows[i].length; j++) {
        if (rows[i][j] == '@') {
            const p = new Vector(i, j)
            if (directions8.map(d => p.plus(d))
                .filter(p => p.x >= 0 && p.y >= 0 && p.x < rows.length && p.y < rows[i].length && rows[p.x][p.y] == '@')
                .length < 4) {
                answer++
            }
        }
    }
}
console.log(answer)
