function unirArreglos(arreglo1, arreglo2) {
    let union = [];

    for (let i = 0; i < arreglo1.length; i++) {
        union.push(arreglo1[i]);
    }

    for (let i = 0; i < arreglo2.length; i++) {
        let repetido = false;

        for (let j = 0; j < union.length; j++) {
            if (arreglo2[i] === union[j]) {
                repetido = true;
            }
        }
        if (!repetido) {
            union.push(arreglo2[i]);
        }
    }
    return union;
}

let cantidad12a = parseInt(prompt("¿Cuántos números tendrá el primer arreglo?"));
let arregloA = [];
for (let i = 0; i < cantidad12a; i++) {
    arregloA[i] = parseInt(prompt("Ingrese un número para el primer arreglo:"));
}

let cantidad12b = parseInt(prompt("¿Cuántos números tendrá el segundo arreglo?"));
let arregloB = [];
for (let i = 0; i < cantidad12b; i++) {
    arregloB[i] = parseInt(prompt("Ingrese un número para el segundo arreglo:"));
}
console.log("Unión de arreglos (sin repetidos):", unirArreglos(arregloA, arregloB));