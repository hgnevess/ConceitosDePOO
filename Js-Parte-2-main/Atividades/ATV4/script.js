class Funcionario{
    constructor(nome, salario){
        this.nome = nome;
        this.salario = salario;
    }
}

class Gerente extends Funcionario{
    constructor(bonus){
        this.bonus = bonus;
    }
    calcularSalario(salario){
        this.salario + this.bonus;
    }
       
}






