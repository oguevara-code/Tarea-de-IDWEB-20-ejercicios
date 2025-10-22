function contarFrecuencias(arreglo) {
    let mapa = new Map();

    for (let i = 0; i < arreglo.length; i++) {
        let num = arreglo[i];
        if (mapa.has(num)) {
            let valor = mapa.get(num);
            mapa.set(num, valor + 1);
        } else {
            mapa.set(num, 1);
        }
    }
    return mapa;
}

let cantidad14 = parseInt(prompt("¿Cuántos números desea ingresar?"));
let numeros14 = [];
for (let i = 0; i < cantidad14; i++) {
    numeros14[i] = parseInt(prompt("Ingrese un número:"));
}
let frecuencias = contarFrecuencias(numeros14);
console.log("Frecuencias:", frecuencias);