function Dispositivo(marca) {
    this.marca = marca
}

Dispositivo.prototype.encender = function () {
    return `La marca ${this.marca} esta encendida`
}

function Computadora(marca, ram) {
    Dispositivo.call(this, marca)
    this.ram = ram
}

Computadora.prototype = Object.create(Dispositivo.prototype)
Computadora.prototype.constructor = Computadora

Computadora.prototype.procesar = function () {
    return `Procesando con ${this.ram} de ram`
}

Laptop.prototype = Object.create(Computadora.prototype)
Laptop.prototype.constructor = Laptop

function Laptop(marca, ram, bateria) {
    Computadora.call(this, marca, ram)
    this.bateria = bateria
}

Laptop.prototype.cargar = function () {
    return `Bateria de ${this.bateria} cargada`
}

const laptop = new Laptop('Lenovo', '16GB', '80%')

console.log(laptop.encender())
console.log(laptop.procesar())
console.log(laptop.cargar())
