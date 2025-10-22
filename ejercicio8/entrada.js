function invertirArreglo(arreglo) {
    let invertido = [];
    for (let i = arreglo.length - 1; i >= 0; i--) {
        invertido.push(arreglo[i]);
    }
    return invertido;
}

let cantidad8 = parseInt(prompt("¿Cuántos números desea ingresar?"));
let numeros8 = [];
for (let i = 0; i < cantidad8; i++) {
    numeros8[i] = parseFloat(prompt("Ingrese un número:"));
}

console.log("Arreglo invertido:", invertirArreglo(numeros8));