function Animal(nombre) {
    this.nombre = nombre // Propiedad de instancia
}


//Metodo de prototipo(dormir)
Animal.prototype.dormir = function () {
    return `${this.nombre} dormir`
}

//Instancias
const gato = new Animal('Michi')
const perro = new Animal('Firulais')

//Ambos comparten el mismo metodo dormir
console.log(gato.dormir())
console.log(perro.dormir())

//hasOwnProperty() devuelve true si la propiedad pertenece directamente al objeto
//y false si pertenece al prototipo
console.log(gato.hasOwnProperty('dormir'))
console.log(perro.hasOwnProperty('dormir'))