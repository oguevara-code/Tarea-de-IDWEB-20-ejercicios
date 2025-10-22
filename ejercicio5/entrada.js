function mostrarResultado(numero) {
    function calcularDoble(n) {
        return n * 2;
    }

    let doble = calcularDoble(numero);
    console.log("El doble de " + numero + " es: " + doble);
}

let n = parseFloat(prompt("Ingrese un número:"));
mostrarResultado(n);