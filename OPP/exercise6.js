class Usuario {
    #activo
    constructor(nombre, email) {
        this.nombre = nombre
        this.email = email
        this.#activo = true
    }

    saludar() {
        return `Hola soy ${this.nombre}`
    }

    get estado() {
        return this.#activo ? "activo" : "inactivo"
    }

    desactivar() {
        return this.#activo = false

    }
}

class Admin extends Usuario {
    constructor(nombre, email) {
        super(nombre, email)
        this.permisos = []
    }

    agregarPermiso(permiso) {
        this.permisos.push(permiso)
    }

    listarPermisos() {
        return `Permisos: ${this.permisos.join(", ")}`
    }

    saludar() {
        return `${super.saludar()} (Admin)`
    }

    tienePermiso(permiso) {
        return this.permisos.includes(permiso)
    }
}

const admin = new Admin("Juan", "juan@mail.com")

admin.agregarPermiso("leer")
admin.agregarPermiso("escribir")

console.log(admin.saludar())
console.log(admin.listarPermisos())
console.log(admin.estado)

admin.desactivar()
console.log(admin.estado)


