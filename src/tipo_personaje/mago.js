
import Enemigo from "../jugadores/Enemigo.js";
import Personaje from "../jugadores/Personaje.js";
class Mago{
    constructor(nombre, stamina, defensa, vidas, item, clase, nivel, poderAtaque, precisionAtaque){
        this.personaje = new Personaje(nombre, stamina, defensa, vidas, item, clase, nivel);
        this.enemigo = new Enemigo(poderAtaque, precisionAtaque);
    }

    atacar(){
        if (this.hechizo) {
            this.hechizo.lanzar(this.personaje.nombre);
        } else {
            this.personaje.atacar();
        }
    }

    recibirDanio(danio){
        this.personaje.recibirDanio(danio);
    }
}

export default Mago;