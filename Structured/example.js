// 1. SECUENCIA — instrucciones en orden
const x = 5
const y = x * 2    // depende de x
const z = y + 1    // depende de y

// 2. SELECCIÓN — bifurcaciones
if (z > 10) {
    console.log('grande')
} else if (z === 10) {
    console.log('exacto')
} else {
    console.log('chico')
}

// switch para múltiples casos exactos
switch (z) {
    case 10: console.log('diez'); break
    case 11: console.log('once'); break  // z=11, entra aquí
    default: console.log('otro')
}

// 3. ITERACIÓN — repetición controlada
for (let i = 0; i < 3; i++) {
    console.log(i)              // 0, 1, 2
}

const frutas = ['mango', 'pera', 'uva']
for (const fruta of frutas) {   // for...of: itera valores
    console.log(fruta)
}

let n = 3
while (n > 0) {
    console.log(n)
    n--                         // 3, 2, 1
}