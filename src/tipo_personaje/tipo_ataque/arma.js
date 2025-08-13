class Arma{
    constructor(nombre, danio, tipo){
        this.nombre = nombre;
        this.danio = danio;
        this.tipo = tipo;
    }

    atacar(nombrePersonaje){
        console.log(`${nombrePersonaje} ataca con ${this.nombre} causando ${this.danio} de daño`);
    }
}

export default Arma;
