const notas = [2.5, 3.8, 4.2, 1.9, 5.0, 3.0]

function ListaNotas(notas) {
    let aprobados = 0
    let reprobados = 0
    let excelentes = 0
    for (const nota of notas) {
        if (nota < 3.5) {
            console.log("Reprobado")
            reprobados++
        } else if (nota >= 3.5 && nota < 4.5) {
            console.log("Aprobado")
            aprobados++
        } else if (nota >= 4.5 && nota <= 5) {
            console.log("Excelente")
            excelentes++
        }
    }
    console.log("Total de aprobados: " + aprobados)
    console.log("Total de reprobados: " + reprobados)
    console.log("Total de excelentes: " + excelentes)
}


ListaNotas(notas)