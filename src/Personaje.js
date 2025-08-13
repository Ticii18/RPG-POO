class Personaje{
    // atributos
    constructor(nombre, stamina, defensa, vidas, item, clase, nivel){
        this.nombre = nombre;
        this.stamina = stamina;
        this.defensa = defensa;
        this.vidas = vidas;
        this.item = item;
        this.clase = clase;
        this.nivel = nivel;

        this.nombre = this.nombre.toLowerCase();
    }

    // Metodos:
    atacar(){
        console.log(`${this.nombre} ataca con su ${this.clase}`);
    }

    recibirDanio(danio){
        console.log(`${this.nombre} recibe ${danio} puntos de daño`);
    } 
}

export default Personaje;