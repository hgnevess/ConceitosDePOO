class Dispositivo {
    constructor(marca, modelo) {
        this.marca = marca;
        this.modelo = modelo;
    }
    ligar() {
        console.log("Dispositivo Ligado");
    }
}

class Smartphone extends Dispositivo {
    constructor(marca, modelo, sistemaOperacional) {
        super(marca, modelo);
        this.sistemaOperacional = sistemaOperacional;
    }
    ligar() {
        console.log(`Smartphone com ${this.sistemaOperacional} ligado`);
    }
}

let celular = new Dispositivo("Apple", "iPhone 14");
let smartphone = new Smartphone("Sansung", "Galaxy", "Android");

celular.ligar();   
smartphone.ligar();    
