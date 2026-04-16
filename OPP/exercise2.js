class Persona {
    constructor(nombre) {
        this.nombre = nombre
    }

}

class Estudiaante extends Persona {
    constructor(nombre, carrera) {
        super(nombre)
        this.carrera = carrera
    }
}

const e = new Estudiaante('Luis', 'Informatica')

console.log(e.nombre)
console.log(e.carrera)