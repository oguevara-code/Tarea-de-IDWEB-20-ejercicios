function paresAlCuadrado(arreglo) {
    let nuevos = [];
    for (let i = 0; i < arreglo.length; i++) {
        if (arreglo[i] % 2 === 0) {
            nuevos.push(arreglo[i] * arreglo[i]);
        }
    }
    return nuevos;
}

let cantidad10 = parseInt(prompt("¿Cuántos números desea ingresar?"));
let numeros10 = [];
for (let i = 0; i < cantidad10; i++) {
    numeros10[i] = parseInt(prompt("Ingrese un número:"));
}

console.log("Números pares elevados al cuadrado:", paresAlCuadrado(numeros10));