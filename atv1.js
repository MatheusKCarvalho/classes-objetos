class livro{
    constructor(titulo, autor, ano, genero){
        this.titulo = titulo
        this.autor = autor
        this.ano = ano
        this.genero = genero
    }

    apresentarLivro(){
        return `Titulo: ${this.titulo} \n Autor:  ${this.autor} \n Ano:  ${this.ano} \n Genero: ${this.genero}`
    }

    atualizaGenero(novoGenero){
    if (novoGenero == ""){
        console.log("por favor informe uma Genero valida!");
        return false
    }
    
    this.genero = novoGenero
    }
}

let livro1 = new livro("Dom Casmurro","Machado de Assis", 1899, "Romance realista")
let livro2 = new livro(1984,"George Orwell", 1949, "Romance distópico")
let livro3 = new livro("A Hora da Estrela","Clarice Lispector", 1977, "Romance")

console.log(livro1.titulo)
console.log(livro1.apresentarLivro());
console.log(livro2.apresentarLivro());
console.log(livro3.apresentarLivro());
livro2.atualizaGenero("Romance") 
console.log(livro2.apresentarLivro());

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
let gago = new funcionario("Nicolas","Sub-lider", 6500, "65 Horas")