class Endereco{
    constructor(rua, bairro, cidade, estado){
        this.rua = rua;
        this.bairro = bairro;
        this.cidade = cidade;
        this.estado = estado
    }
    
    set novaRua(rua){
        this.rua = rua
    }
    set novoBairro(bairro){
        this.bairro = bairro
    }
    set novaCidade(cidade){
        this.cidade = cidade
    }
    set novoEstado(estado){
        this.estado = estado
    }

}

let ruazinha = new Endereco('rua antonio zacarelli', 'aracy', 'sao carlos', 'sp')
console.log(ruazinha);






