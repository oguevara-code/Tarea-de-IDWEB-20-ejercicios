function contarUnicos(arreglo) {
    let unicos = [];

    for (let i = 0; i < arreglo.length; i++) {
        let repetido = false;

        for (let j = 0; j < unicos.length; j++) {
            if (arreglo[i] === unicos[j]) {
                repetido = true;
            }
        }
        if (!repetido) {
            unicos.push(arreglo[i]);
        }
    }
    return unicos.length;
}

let cantidad11 = parseInt(prompt("¿Cuántos números desea ingresar?"));
let numeros11 = [];

for (let i = 0; i < cantidad11; i++) {
    numeros11[i] = parseInt(prompt("Ingrese un número:"));
}

console.log("Cantidad de valores únicos:", contarUnicos(numeros11));