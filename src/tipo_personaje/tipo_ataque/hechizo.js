class Hechizo{
    constructor(nombre, poder, precision){
        this.nombre = nombre;
        this.poder = poder;
        this.precision = precision;
    }

    lanzar(nombrePersonaje){
        console.log(`${nombrePersonaje} lanza el hechizo ${this.nombre} con ${this.poder} de poder y ${this.precision} de precisión`);
    }
}

export default Hechizo;