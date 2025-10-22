function cambiarCiudad(persona) {
    persona.ciudadResidencia = prompt("Ingrese la nueva ciudad:");
    return persona;
}

let persona1 = {
    nombre: "Juan",
    edad: 19,
    ciudadResidencia: "Arequipa"
};

console.log("Antes del cambio:", persona1);
cambiarCiudad(persona1);
console.log("Despues del cambio:", persona1);   