import Bonus from './bonus.js';
import RestaurarStamina from './restaurar_stamina.js';
import VidaExtra from './vida_extra.js';

class Inventario{
    constructor(){
        this.items = [];
    }

    agregarItem(item){
        this.items.push(item);
    }

    usarItem(index, personaje){
        if(index < 0 || index >= this.items.length){
            console.log("Ítem no válido");
            return;
        }
        this.items[index].usar(personaje);
        this.items.splice(index, 1);
    }

}

export { Inventario, Bonus, RestaurarStamina, VidaExtra };
