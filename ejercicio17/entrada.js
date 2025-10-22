function mostrarPropiedades(objeto) {
    let contador = 0;

    for (let prop in objeto) {
        console.log("Propiedad:", prop, "Valor:", objeto[prop]);
        contador = contador + 1;
    }
    console.log("El objeto tiene", contador, "propiedades");
    return contador;
}

let carro = {
    marca: "Toyota",
    modelo: "Corolla",
    año: 2020
};
mostrarPropiedades(carro);