function calcularTotal(precio1, precio2, callback) {
    let total = precio1 + precio2;
    callback(total);
}

function mostrarTotal(resultado) {
    console.log("El total de la compra es:", resultado);
}

let p1 = parseFloat(prompt("Ingrese el primer precio:"));
let p2 = parseFloat(prompt("Ingrese el segundo precio:"));

calcularTotal(p1, p2, mostrarTotal);