const numeros = [3, 7, 2, 8, 1, 9, 4, 6]

function procesarNumeros(numeros) {

    const numerosFiltrados = numeros.filter(numero => numero > 4)

    const numerosMap = numeros.map(numero => numero * 2)

    const numerosReduce = numeros.reduce((acumulador, numero) => acumulador + numero, 0)

    return {
        filtrados: numerosFiltrados,
        duplicados: numerosMap,
        suma: numerosReduce
    }
}

console.log(procesarNumeros(numeros))