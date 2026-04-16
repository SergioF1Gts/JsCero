const archivos = ["documento.txt", "virus.exe", "foto.jpg", "instalador.exe"];

function escanear(lista) {
    for (let i = 0; i < lista.length; i++) {
        if (lista[i].includes(".exe")) {
            console.log("Archivo peligroso: " + lista[i])
        }
    }
}

escanear(archivos)