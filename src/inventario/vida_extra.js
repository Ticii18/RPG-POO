class VidaExtra{
    constructor(sumarVida){
        this.sumarVida = sumarVida;
    }

    usar(personaje){
        personaje.vida += this.sumarVida;
    }
}

export default VidaExtra;