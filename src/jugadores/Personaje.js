
class Personaje{
    #stamina;
    #defensa;
    #vidas;
    constructor(nombre, stamina, defensa, vidas, item, clase, nivel){
        this.nombre = nombre.toLowerCase();
        this.#stamina = stamina;
        this.#defensa = defensa;
        this.#vidas = vidas;
        this.item = item;
        this.clase = clase;
        this.nivel = nivel;
    }

    get stamina() { return this.#stamina; }
    set stamina(val) {
        if (val >= 0) this.#stamina = val;
    }
    get defensa() { return this.#defensa; }
    set defensa(val) {
        if (val >= 0) this.#defensa = val;
    }
    get vidas() { return this.#vidas; }
    set vidas(val) {
        if (val >= 0) this.#vidas = val;
    }

    // Metodos:

    atacar(){
        console.log(`${this.nombre} ataca con su ${this.clase}`);
    }

    recibirDanio(danio){
        console.log(`${this.nombre} recibe ${danio} puntos de daño`);
        // Ejemplo de uso de encapsulamiento
        this.#vidas -= 1;
    }
}

export default Personaje;