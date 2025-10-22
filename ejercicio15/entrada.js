function intercambiarMapa(mapa) {
    let nuevoMapa = new Map();

    for (let [clave, valor] of mapa) {
        nuevoMapa.set(valor, clave);
    }

    return nuevoMapa;
}

let mapaEjemplo = new Map();
mapaEjemplo.set("A", 1);
mapaEjemplo.set("B", 2);
mapaEjemplo.set("C", 3);

let mapaInvertido = intercambiarMapa(mapaEjemplo);
console.log("Mapa original:", mapaEjemplo);
console.log("Mapa con claves y valores intercambiados:", mapaInvertido);