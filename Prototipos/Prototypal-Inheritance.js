/* 
Construí: Ser con método existir() → Animal hereda de Ser, agrega respirar() → Gato hereda de Animal, agrega maullar(). Una instancia de Gato debe poder llamar los 3 métodos.
*/

function ser(nombre) {
    this.nombre = nombre
}

ser.prototype.existir = function () {
    return `${this.nombre} existe`
}

function Animal(nombre, especie) {
    ser.call(this, nombre)
    this.especie = especie
}


// 1. PRIMERO conectamos con el padre
Animal.prototype = Object.create(ser.prototype)
Animal.prototype.constructor = Animal

// 2. DESPUÉS añadimos los métodos (si lo haces antes, se borran)
Animal.prototype.respirar = function () {
    return `${this.nombre} respira`
}

// Repetimos el orden: Primero conexión, luego métodos
Gato.prototype = Object.create(Animal.prototype)
Gato.prototype.constructor = Gato

function Gato(nombre, color) {
    Animal.call(this, nombre)
    this.color = color
}


Gato.prototype.maullar = function () {
    return `${this.nombre} maulla`
}

const michi = new Gato('Michi', 'Negro')
console.log(michi.existir())
console.log(michi.respirar())
console.log(michi.maullar())
