function notas() {
    for (let i = 1; i <= 10; i++) {
        if (i >= 0 && i < 4) {
            console.log("Insuficiente")
        } else if (i >= 4 && i < 7) {
            console.log("Suficiente")
        } else if (i >= 7 && i < 9) {
            console.log("Bien")
        } else if (i >= 9 && i <= 10) {
            console.log("Excelente")
        }
    }
    return notas
}

console.log(notas())
