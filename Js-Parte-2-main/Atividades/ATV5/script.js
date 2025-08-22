class Animalk{
    constructor(nome){
        this.nome = nome;
    }
    emitirSom(){
        console.log("Som");
    }
}

class Cachorro extends Animal{
    constructor(nomeAnimal){
        super(nomeAnimal);      
    }
    emitirSom(){
        console.log('au au');
    }   
}

class Gato extends Animal{
    constructor(nomeAnimal){
        super(nomeAnimal);
    }
    emitirSom(){
        console.log('maui');
    }
}





