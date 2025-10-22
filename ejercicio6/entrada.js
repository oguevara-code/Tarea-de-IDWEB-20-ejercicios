function sumarPositivos(arreglo) {
    let suma = 0;
    for (let i = 0; i < arreglo.length; i++) {
        if (arreglo[i] > 0) {
            suma += arreglo[i];
        }
    }
    return suma;
}

let cantidad6 = parseInt(prompt("¿Cuántos números desea ingresar?"));
let numeros6 = [];
for (let i = 0; i < cantidad6; i++) {
    numeros6[i] = parseFloat(prompt("Ingrese un número:"));
}

console.log("Suma de positivos:", sumarPositivos(numeros6));