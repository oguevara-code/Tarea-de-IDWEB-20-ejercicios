function crearMapa(claves, valores) {
    let mapa = new Map();

    for (let i = 0; i < claves.length; i++) {
        mapa.set(claves[i], valores[i]);
    }
    return mapa;
}

let cantidad13 = parseInt(prompt("¿Cuántos elementos tendrá el mapa?"));
let claves = [];
let valores = [];

for (let i = 0; i < cantidad13; i++) {
    claves[i] = prompt("Ingrese la clave " + (i + 1) + ":");
    valores[i] = prompt("Ingrese el valor " + (i + 1) + ":");
}

let miMapa = crearMapa(claves, valores);
console.log("Mapa creado:", miMapa);