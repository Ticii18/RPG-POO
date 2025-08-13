// Servicio de orquestación para el RPG
import { Inventario, Bonus, RestaurarStamina, VidaExtra } from './inventario/inventario.js';
import Guerrero from './tipo_personaje/guerrero.js';
import Mago from './tipo_personaje/mago.js';
import Arma from './tipo_personaje/tipo_ataque/arma.js';
import Hechizo from './tipo_personaje/tipo_ataque/hechizo.js';

class RPGService {
    constructor() {
        this.personajes = [];
    }

    altaPersonaje(personaje) {
        this.personajes.push(personaje);
    }

    bajaPersonaje(nombre) {
        this.personajes = this.personajes.filter(p => p.personaje.nombre !== nombre);
    }

    modificarPersonaje(nombre, cambios) {
        const pj = this.personajes.find(p => p.personaje.nombre === nombre);
        if (pj) {
            Object.assign(pj.personaje, cambios);
        }
    }

    listarPersonajes() {
        return this.personajes.map(p => p.personaje.nombre);
    }
    listarTipo(){
        return this.personajes.map(t=>t.personaje.clase);
    }
    jugarTurno(nombre) {
        const pj = this.personajes.find(p => p.personaje.nombre === nombre);
        if (pj) {
            pj.atacar();
        }
    }
}

export default RPGService;
