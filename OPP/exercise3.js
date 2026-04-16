class Animal {
    hablar() {
        return 'Hacer sonido'
    }
}

class Perro extends Animal {
    hablar() {
        return super.hablar() + ' Ladra fuerte'
    }
}

const perro = new Perro()
console.log(perro.hablar())
