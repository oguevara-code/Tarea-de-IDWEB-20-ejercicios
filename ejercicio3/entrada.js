function operar(a, b, operacion) {
    return operacion(a, b);
}

const sumar = (x, y) => x + y;
const restar = (x, y) => x - y;
const multiplicar = (x, y) => x * y;
const dividir = (x, y) => x / y;
const potencia = (x, y) => x ** y;
const modulo = (x, y) => x % y;

let num1 = parseFloat(prompt("Ingrese el primer número:"));
let num2 = parseFloat(prompt("Ingrese el segundo número:"));

console.log("Suma:", operar(num1, num2, sumar));
console.log("Resta:", operar(num1, num2, restar));
console.log("Multiplicación:", operar(num1, num2, multiplicar));
console.log("División:", operar(num1, num2, dividir));
console.log("Potencia:", operar(num1, num2, potencia));
console.log("Módulo:", operar(num1, num2, modulo));