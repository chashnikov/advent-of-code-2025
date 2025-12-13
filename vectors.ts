export class Vector {
    readonly x: number
    readonly y: number

    constructor(x: number, y: number) {
        this.x = x
        this.y = y
    }

    plus(other: Vector) {
        return new Vector(this.x + other.x, this.y + other.y)
    }

    minus(other: Vector) {
        return new Vector(this.x - other.x, this.y - other.y)
    }

    multiply(scalar: number) {
        return new Vector(this.x * scalar, this.y * scalar)
    }

    getFrom(grid: string[][]): string | null {
        if (!grid[this.y]) return null
        return grid[this.y][this.x]
    }
}

export const directions4 = [new Vector(1, 0), new Vector(0, 1), new Vector(-1, 0), new Vector(0, -1)]
export const directions8 = directions4.concat([new Vector(1, 1), new Vector(1, -1), new Vector(-1, 1), new Vector(-1, -1)])