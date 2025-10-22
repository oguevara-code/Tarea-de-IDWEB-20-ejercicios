class Persona {
    constructor(nombre, edad, ciudad) {
        this.nombre = nombre;
        this.edad = edad;
        this.ciudad = ciudad;
    }

    toString() {
        return "Nombre: " + this.nombre + ", Edad: " + this.edad + ", Ciudad: " + this.ciudad;
    }
}

class Estudiante extends Persona {
    constructor(nombre, edad, ciudad, carrera, codigo) {
        super(nombre, edad, ciudad);
        this.carrera = carrera;
        this.codigo = codigo;
    }

    estudiar() {
        console.log(this.nombre + " está estudiando " + this.carrera);
    }

    toString() {
        return super.toString() + ", Carrera: " + this.carrera + ", Código: " + this.codigo;
    }
}

class Profesor extends Persona {
    constructor(nombre, edad, ciudad, curso, salario) {
        super(nombre, edad, ciudad);
        this.curso = curso;
        this.salario = salario;
    }

    enseñar() {
        console.log(this.nombre + " enseña el curso de " + this.curso);
    }

    toString() {
        return super.toString() + ", Curso: " + this.curso + ", Salario: " + this.salario;
    }
}

let persona20 = new Persona("Luis", 30, "Arequipa");
let estudiante20 = new Estudiante("Ana", 20, "Lima", "Ingeniería", "A123");
let profesor20 = new Profesor("Carlos", 45, "Cusco", "Matemáticas", 2500);

let lista = [persona20, estudiante20, profesor20];

function mostrarLista(arreglo) {
    for (let i = 0; i < arreglo.length; i++) {
        console.log(arreglo[i].toString());
    }
}

mostrarLista(lista);