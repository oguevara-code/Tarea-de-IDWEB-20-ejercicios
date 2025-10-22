const evaluarNumero = num => {
    if (num > 0) 
        return "El número es positivo";
    else if (num < 0) 
        return "El número es negativo";
    else 
        return "El número es cero";
};

let numero = parseFloat(prompt("Ingrese un número:"));
console.log(evaluarNumero(numero));