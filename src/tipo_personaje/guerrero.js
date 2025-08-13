import Enemigo from "../Enemigo.js";
import Personaje from "../Personaje.js";

class Guerrero{
    constructor(nombre, stamina, defensa, vidas, item, clase, nivel, poderAtaque, precisionAtaque){
        this.personaje = new Personaje(nombre, stamina, defensa, vidas, item, clase, nivel);
        this.enemigo = new Enemigo(poderAtaque, precisionAtaque);
    }

    atacar(){
        if (this.arma) {
            this.arma.atacar(this.personaje.nombre);
        } else {
            this.personaje.atacar();
        }
    }

    recibirDanio(danio){
        this.personaje.recibirDanio(danio);
    }
}

export default Guerrero