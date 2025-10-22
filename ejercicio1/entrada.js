function promedioDeclarada(a, b, c) {
    return (a + b + c) / 3;
}

const promedioExpresada = function(a, b, c) {
    return (a + b + c) / 3;
};

const promedioFlechaBloque = (a, b, c) => {
    return (a + b + c) / 3;
};

const promedioFlechaSimple = (a, b, c) => (a + b + c) / 3;

let n1 = parseFloat(prompt("Ingrese el primer número:"));
let n2 = parseFloat(prompt("Ingrese el segundo número:"));
let n3 = parseFloat(prompt("Ingrese el tercer número:"));

console.log("Promedio (declarada):", promedioDeclarada(n1, n2, n3));
console.log("Promedio (expresada):", promedioExpresada(n1, n2, n3));
console.log("Promedio (flecha con bloque):", promedioFlechaBloque(n1, n2, n3));
console.log("Promedio (flecha simple):", promedioFlechaSimple(n1, n2, n3));