// criando classes
// class sempre PascalCase(primeira e outras palavras em MAIUSCULAS)
//kebab-case para arquivos
//camelCase para variaveis e funcoes
 
 
//nome
//idade
//profissao
class pessoa {
    //criando a base da class
    constructor(nomePessoa, idadePessoa, profissaoPessoa){
        this.nome = nomePessoa
        this.idade = idadePessoa
        this.profissao = profissaoPessoa
    }
 
    quemSouEu(){
        return `oi, eu sou o ${this.nome}, tenho ${this.idade} anos e trabalho como ${this.profissao}`
    }
 
    meuEndereco(){
        return `seu endereço é ${this.lougradouro} numero ${this.nCasa}`
    }
    atualizaProfissao(novaProfissao){
        if (novaProfissao == ""){
            console.log("por favor informe uma profissão valida!");
            return false
           
        }
       
        this.profissao = novaProfissao
    }
 
    atualizarEndereco(lougradouro, nCasa){
        if(lougradouro != "" && nCasa >= 0){
            this.lougradouro = lougradouro
            this.nCasa = nCasa
        }
        else{
            console.log("Endereço nao cadastrado, por favor revise!");
           
        }
    }
 
 
}
 
 
 
let pessoa1 = new pessoa("Matheus", 18, "balconista")
let pessoa2 = new pessoa("Tanana", 17, "operador de maquinas")
 
// console.log(pessoa1.nome);
// console.log(pessoa1.idade);
// console.log(pessoa1.profissao);
 
console.log(pessoa1.quemSouEu());
pessoa1.atualizaProfissao("Basqueteiro")
console.log(pessoa1.quemSouEu());
 
// console.log(pessoa2.quemSouEu());
// pessoa2.profissao = "vagabundo"
// console.log(pessoa2.quemSouEu());
// pessoa1.atualizaProfissao("")
// console.log(pessoa2.quemSouEu());
 
 
pessoa1.atualizarEndereco("Rua do pacifico", 69)
pessoa2.atualizarEndereco("",0)
 
console.log(pessoa1.meuEndereco());