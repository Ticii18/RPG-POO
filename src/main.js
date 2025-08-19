// CLI para el RPG
import readlineSync from "readline-sync";
import RPGService from "./RPGService.js";
import Enemigo from "./jugadores/Enemigo.js";
import Guerrero from "./tipo_personaje/guerrero.js";
import Mago from "./tipo_personaje/mago.js";
import Arma from "./tipo_personaje/tipo_ataque/arma.js";
import Hechizo from "./tipo_personaje/tipo_ataque/hechizo.js";
import {
    Inventario,
    Bonus,
    RestaurarStamina,
    VidaExtra,
} from "./inventario/inventario.js";

const service = new RPGService();

function crearPersonaje() {
    let nombre = '';
    while (!nombre || nombre.trim() === '' || service.personajes.some(p => p.personaje.nombre === nombre.trim().toLowerCase())) {
        nombre = readlineSync.question("Nombre del personaje: ");
        if (!nombre || nombre.trim() === '') {
            console.log("El nombre no puede estar vacío.");
        } else if (service.personajes.some(p => p.personaje.nombre === nombre.trim().toLowerCase())) {
            console.log("Ese nombre ya está en uso. Elige otro.");
        }
    }
    nombre = nombre.trim().toLowerCase();
    let tipo = '';
    while (tipo !== 'guerrero' && tipo !== 'mago') {
        tipo = readlineSync.question("Tipo (guerrero/mago): ").toLowerCase();
        if (tipo !== 'guerrero' && tipo !== 'mago') {
            console.log("Tipo inválido. Debe ser 'guerrero' o 'mago'.");
        }
    }
    let personaje;
    if (tipo === "guerrero" || tipo === 1) {
        const arma = new Arma("Espada", 20, "corte");
        personaje = new Guerrero(nombre, 100, 20, 3, null, "guerrero", 1, 25, 90);
        personaje.arma = arma;
    } else if (tipo === "mago" || tipo === 2) {
        const hechizo = new Hechizo("Bola de Fuego", 30, 80);
        personaje = new Mago(nombre, 80, 10, 2, null, "mago", 1, 35, 85);
        personaje.hechizo = hechizo;
    }
    else{
        console.log(nombre + " no es un tipo de personaje válido. Debe ser 'guerrero' o 'mago'.");
    }
    const inventario = new Inventario();
    inventario.agregarItem(new Bonus(10));
    inventario.agregarItem(new RestaurarStamina(20));
    inventario.agregarItem(new VidaExtra(1));
    personaje.personaje.item = inventario;
    service.altaPersonaje(personaje);
    console.log("Personaje creado!");
}

function menu() {
    while (true) {
        console.log("\n1. Crear personaje");
        console.log("2. Listar personajes");
        console.log("3. Jugar turno");
        console.log("4. Listar Inventario del jugador");
        console.log("5. Salir");
        let op = '';
        while (!['1','2','3','4','5'].includes(op)) {
            op = readlineSync.question("Opcion: ");
            if (!['1','2','3','4','5'].includes(op)) {
                console.log("Opcion invalida");
            }
        }
        if (op === "1") crearPersonaje();
        else if (op === "2") {
            if (service.personajes.length === 0) {
                console.log("No hay personajes registrados.");
            } else {
                service.personajes.forEach(pj => {
                    console.log(`Personaje: ${pj.personaje.nombre} | Clase: ${pj.personaje.clase}`);
                });
            }
        }
        else if (op === "3") {
            if (service.personajes.length === 0) {
                console.log("No hay personajes registrados.");
            } else {
                let nombre = '';
                while (!nombre || !service.personajes.some(p => p.personaje.nombre === nombre.trim().toLowerCase())) {
                    nombre = readlineSync.question("Nombre del personaje: ");
                    if (!nombre || nombre.trim() === '') {
                        console.log("El nombre no puede estar vacío.");
                    } else if (!service.personajes.some(p => p.personaje.nombre === nombre.trim().toLowerCase())) {
                        console.log("Personaje no encontrado.");
                    }
                }
                const pj = service.personajes.find(p => p.personaje.nombre === nombre.trim().toLowerCase());
                const enemigo = new Enemigo(15, 80);
                let turno = 1;
                let vidaJugador = pj.personaje.vidas * 50;
                let vidaEnemigo = 100;
                console.log(`\n¡Comienza la pelea entre ${pj.personaje.nombre} y el enemigo!`);
                while (vidaJugador > 0 && vidaEnemigo > 0) {
                    console.log(`\n--- Turno ${turno} ---`);
                    // Ataca el jugador
                    if (pj.atacar) {
                        if (pj.arma) {
                            pj.arma.atacar(pj.personaje.nombre);
                            vidaEnemigo -= pj.arma.danio;
                        } else if (pj.hechizo) {
                            pj.hechizo.lanzar(pj.personaje.nombre);
                            vidaEnemigo -= pj.hechizo.poder;
                        } else {
                            pj.personaje.atacar();
                            vidaEnemigo -= 10;
                        }
                    }
                    if (vidaEnemigo <= 0) {
                        console.log("¡Ganaste! El enemigo fue derrotado.");
                        break;
                    }
                    // Ataca el enemigo
                    enemigo.atacar();
                    vidaJugador -= enemigo.poderAtaque;
                    if (vidaJugador <= 0) {
                        console.log("Perdiste... El enemigo te derrotó.");
                        break;
                    }
                    console.log(`Vida de ${pj.personaje.nombre}: ${vidaJugador}`);
                    console.log(`Vida del enemigo: ${vidaEnemigo}`);
                    turno++;
                }
            }
        } else if (op === "4") {
            if (service.personajes.length === 0) {
                console.log("No hay personajes registrados.");
            } else {
                let nombre = '';
                while (!nombre || !service.personajes.some(p => p.personaje.nombre === nombre.trim().toLowerCase())) {
                    nombre = readlineSync.question("Nombre del personaje: ");
                    if (!nombre || nombre.trim() === '') {
                        console.log("El nombre no puede estar vacío.");
                    } else if (!service.personajes.some(p => p.personaje.nombre === nombre.trim().toLowerCase())) {
                        console.log("Personaje no encontrado.");
                    }
                }
                const pj = service.personajes.find(p => p.personaje.nombre === nombre.trim().toLowerCase());
                console.log("Inventario de", nombre.trim().toLowerCase(), ":", pj.personaje.item.items);
            }
        } else if (op === "5") break;
    }
}

menu();
