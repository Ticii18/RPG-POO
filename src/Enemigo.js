class Enemigo{
    constructor(poderAtaque, precisionAtaque){
        this.poderAtaque = poderAtaque;
        this.precisionAtaque = precisionAtaque;
    }

    atacar(){
        console.log(`El enemigo ataca con ${this.poderAtaque} de poder y ${this.precisionAtaque} de precisión`);
    }

    recibir(danio){
        console.log(`El enemigo recibe ${danio} puntos de daño`);
    }
}

export default Enemigo