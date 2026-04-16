function Vehiculo(marca) {
    this.marca = marca
}

Vehiculo.prototype.mover = function () {
    return `${this.nombre} se mueve`
}

function Carro(marca, modelo) {
    Vehiculo.call(this, marca)
    this.modelo = modelo
}

Carro.prototype = Object.create(Vehiculo.prototype)
Carro.prototype.constructor = Carro

Carro.prototype.info = function () {
    return `${this.marca} ${this.modelo}`
}

const bmw = new Carro('Bmw m3', 'M3')


console.log(bmw.info())
console.log(bmw instanceof Vehiculo)
