class Carro{
    constructor(marca, cor, gasolinaRestante, consumo){
        this.marca = marca;
        this.cor = cor;
        this.gasolinaRestante = gasolinaRestante;
        this.consumo = consumo
    }
    
    dirigir(km){
        let litrosGastos = km / this.consumo;
        this.gasolinaRestante = this.gasolinaRestante - litrosGastos
    }
    
    abastecer(litros){
        this.gasolinaRestante = this.gasolinaRestante + litros;
    }

}

let p911 = new Carro('porsche', 'rosa', 64, 5.5);
p911.abastecer(50);
console.log(p911);






