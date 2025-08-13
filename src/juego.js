
import { Inventario, Bonus, RestaurarStamina, VidaExtra } from './inventario/inventario.js';
import Personaje from './Personaje.js';
import Guerrero from './tipo_personaje/guerrero.js';
import Mago from './tipo_personaje/mago.js';
import Arma from './tipo_personaje/tipo_ataque/arma.js';
import Hechizo from './tipo_personaje/tipo_ataque/hechizo.js';

const tipoPersonaje = 'guerrero'; 
const nombre = 'Jugador1';
const arma = new Arma('Espada', 20, 'corte');
const hechizo = new Hechizo('Bola de Fuego', 30, 80);

let personaje;
if (tipoPersonaje === 'guerrero') {
	personaje = new Guerrero(nombre, 100, 20, 3, null, 'guerrero', 1, 25, 90);
	personaje.arma = arma;
} else {
	personaje = new Mago(nombre, 80, 10, 2, null, 'mago', 1, 35, 85);
	personaje.hechizo = hechizo;
}

// Crear inventario y agregar objetos
const inventario = new Inventario();
inventario.agregarItem(new Bonus(10));
inventario.agregarItem(new RestaurarStamina(20));
inventario.agregarItem(new VidaExtra(1));

// Asignar inventario al personaje
personaje.personaje.item = inventario;

// Prueba de uso
console.log('Inventario inicial:', personaje.personaje.item.items);
personaje.personaje.item.usarItem(0, personaje.personaje); // Usa el primer item (Bonus)
console.log('Inventario después de usar un item:', personaje.personaje.item.items);
