
// Toda función tiene una propiedad .prototype
function Vehiculo(marca) {
    this.marca = marca // propiedad del objeto (propia)
}

// Agregamos un método al prototipo de Vehiculo
Vehiculo.prototype.arrancar = function () {
    return `${this.marca} arrancar`
}
// Creamos instancias con new
const bmw = new Vehiculo('Bmw m3')
const audi = new Vehiculo('Audi a4')


// Ambos comparten el MISMO método arrancar
// No se duplica en memoria — está en Vehiculo.prototype
console.log(bmw.arrancar())
console.log(audi.arrancar())


// hasOwnProperty() devuelve true si la propiedad pertenece directamente al objeto
// y false si pertenece al prototipo
console.log(bmw.hasOwnProperty('arrancar')) // false (está en el prototipo)
console.log(audi.hasOwnProperty('marca')) // true (es propiedad propia)

