function Pares() {
    let suma = 0
    for (let i = 1; i <= 15; i++) {
        if (i % 2 === 0) {
            suma += i
        }
    }
    return suma
}

console.log(Pares())