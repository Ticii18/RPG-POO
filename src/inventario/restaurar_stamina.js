class RestaurarStamina{
    constructor(restaurarStamina){
        this.restaurarStamina = restaurarStamina;
    }

    usar(personaje){
        personaje.restaurarStamina(this.restaurarStamina);
    }
}

export default RestaurarStamina;