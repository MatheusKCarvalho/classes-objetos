class funcionario{
    constructor(nome, cargo, salario, horasTrabalhadas){
        this.nome = nome
        this.cargo = cargo
        this.salario = salario
        this.horasTrabalhadas = horasTrabalhadas
    }

    mostrarDados(){
        return `Nome: ${this.nome} \n Cargo:  ${this.cargo} \n Salario:  ${this.salario} \n Horas Trabalhadas: ${this.horasTrabalhadas}`
    }

    aumentarSalario(salarioAumento){
        var salarioAumento = (salarioAumento / 100)
        var novoSalario = this.salario * (this.salario * salarioAumento)

        this.salario = novoSalario

    }
    
}

let matheus = new funcionario("Matheus","Lider", 7000, "55 Horas")
let hiago = new funcionario("Hiago","Sub-lider", 6500, "75 Horas")
let nicolas = new funcionario("Nicolas","Sub-lider", 6500, "65 Horas")

console.log(matheus.mostrarDados())
console.log(hiago.mostrarDados())

matheus.aumentarSalario(10)
hiago.aumentarSalario(20)

console.log(matheus.mostrarDados());
console.log(hiago.mostrarDados());

hiago.alteracaoCargo("Lider")
console.log(hiago.mostrarDados());
