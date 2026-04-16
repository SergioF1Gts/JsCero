class Cuenta {
    constructor(titular, saldo) {
        this.titular = titular
        this.saldo = saldo
    }
}

class CuentaAhorros extends Cuenta {
    constructor(titular, saldo, intereses) {
        super(titular, saldo)
        this.intereses = intereses
    }

    aplicarIntereses() {
        return this.saldo * this.intereses
    }
}

const cuentaAhorros = new CuentaAhorros('Manjiro', 1000, 0.05)
console.log(cuentaAhorros.aplicarIntereses())
