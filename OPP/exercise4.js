class Vehiculo {
    moverse() {
        return 'Se mueve '
    }
}

class Carro extends Vehiculo {
    moverse() {
        return super.moverse() + 'En la carretera'
    }
}

class AutoDeportivo extends Carro {
    moverse() {
        return super.moverse() + ' rpidamente'
    }
}

const autoDeportivo = new AutoDeportivo()
console.log(autoDeportivo.moverse())