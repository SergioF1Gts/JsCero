class Animal {
  #energia
  // constructor se ejecuta con new
  constructor(nombre, sonido) {
    this.nombre = nombre      // propiedad pública
    this.#energia = 100      // propiedad privada (ES2022)
    this.sonido = sonido
  }

  // método de instancia
  hablar() {
    return `${this.nombre}: ${this.sonido}`
  }

  // getter — acceso como propiedad, no método
  get estado() {
    return this.#energia > 50 ? 'activo' : 'cansado'
  }

  // método estático — pertenece a la clase, no a la instancia
  static describir() {
    return 'Soy la clase Animal'
  }
}

class Perro extends Animal {
  constructor(nombre) {
    super(nombre, 'guau')   // llama al constructor padre — OBLIGATORIO antes de this
    this.trucos = []
  }

  aprender(truco) {
    this.trucos.push(truco)
  }

  // override del método padre
  hablar() {
    return `${super.hablar()} (mueve la cola)`   // super llama al padre
  }
}

const perro = new Perro('Rex')
perro.aprender('sentarse')
console.log(perro.hablar())   // "Rex: guau (mueve la cola)"
console.log(Animal.describir()) // "Soy la clase Animal"