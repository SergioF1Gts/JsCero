class figura {


    area() {
        return 0
    }
}

class Rectangulo extends figura {
    constructor(base, altura) {
        super()
        this.base = base
        this.altura = altura
    }

    area() {
        return this.base * this.altura
    }
}

class Cuadrado extends Rectangulo {
    constructor(lado) {
        super(lado, lado)
    }
}

const rectangulo = new Rectangulo(10, 20)
const cuadrado = new Cuadrado(10)

console.log(rectangulo.area())
console.log(cuadrado.area())