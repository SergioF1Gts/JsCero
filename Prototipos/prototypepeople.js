function persona(nombre, edad) {
    this.nombre = nombre
    this.edad = edad
}

persona.prototype.saludar = function () {
    return `${this.nombre} ${this.edad} Hola`
}

persona.prototype.esMayor = function () {
    return this.edad >= 18
}

const persona1 = new persona('Juan', 25)
const persona2 = new persona('Luis', 26)

console.log(persona1.saludar())
console.log(persona2.esMayor())

console.log(persona1.hasOwnProperty('saludar'))
console.log(persona2.hasOwnProperty('nombre'))