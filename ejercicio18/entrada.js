class EquipoFutbol {
    constructor(nombre, ciudad) {
        this.nombre = nombre;
        this.ciudad = ciudad;
    }
    
    saludar() {
        console.log("Hola, somos el equipo " + this.nombre + " de " + this.ciudad);
    }
}

let miEquipo = new EquipoFutbol("Melgar", "Arequipa");
miEquipo.saludar();