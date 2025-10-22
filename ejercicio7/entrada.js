function menorYMayor(arreglo) {
    let menor = arreglo[0];
    let mayor = arreglo[0];

    for (let i = 1; i < arreglo.length; i++) {
        if (arreglo[i] < menor) menor = arreglo[i];
        if (arreglo[i] > mayor) mayor = arreglo[i];
    }

    return [menor, mayor];
}

let cantidad7 = parseInt(prompt("¿Cuántos números desea ingresar?"));
let numeros7 = [];
for (let i = 0; i < cantidad7; i++) {
    numeros7[i] = parseFloat(prompt("Ingrese un número:"));
}

let resultado7 = menorYMayor(numeros7);
console.log("Menor:", resultado7[0], "Mayor:", resultado7[1]);