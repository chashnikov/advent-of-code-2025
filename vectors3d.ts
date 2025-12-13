export class Vector3d {
    readonly x : number
    readonly y : number
    readonly z : number

    constructor(x : number, y : number, z : number) {
        this.x = x
        this.y = y
        this.z = z
    }

    subtract(other : Vector3d) {
        return new Vector3d(this.x - other.x, this.y - other.y, this.z - other.z)
    }

    lenSquare() {
        return this.x**2 + this.y**2 + this.z**2
    }

    distanceTo(other : Vector3d) {
        return this.subtract(other).lenSquare()
    }
}