function Animal(nombre) {
    this.nombre = nombre
}

Animal.prototype.hacerSonido = function () {
    return `${this.nombre} hace un sonido`
}

function Gato(nombre) {
    Animal.call(this, nombre)
}

Gato.prototype = Object.create(Animal.prototype)
Gato.prototype.constructor = Gato

Gato.prototype.HacerSonido = function () {
    return `${this.nombre} Miau`
}

const michi = new Gato('Michi')


console.log(michi.hacerSonido())
console.log(michi.HacerSonido())
console.log(michi instanceof Animal)