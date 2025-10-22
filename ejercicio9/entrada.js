function contarMultiplos(arreglo, numero) {
    let contador = 0;
    for (let i = 0; i < arreglo.length; i++) {
        if (arreglo[i] % numero === 0) {
            contador++;
        }
    }
    return contador;
}

let cantidad9 = parseInt(prompt("¿Cuántos números desea ingresar?"));
let numeros9 = [];
for (let i = 0; i < cantidad9; i++) {
    numeros9[i] = parseInt(prompt("Ingrese un número:"));
}
let divisor = parseInt(prompt("Ingrese el número base para buscar múltiplos:"));

console.log("Cantidad de múltiplos de", divisor, ":", contarMultiplos(numeros9, divisor));