let estaChovendo = false
let estaNublado = true 
let levarGuardaChuva = estaChovendo === true

levarGuardaChuva = estaNublado === true 

console.log(levarGuardaChuva)

const saldoEmCOnta = 101 

const valorDoProduto = 101

if(saldoEmConta >= valorDoProduto){
console.log("Vc consegue comprar")
} else{
    console.log("Saldo insuficiente")
}

let numero =-1

if(numero >=0) 
    console.log("O numero é POSITIVO")
 else  
    console.log("O numero é NEGATIVO")
 



    const logado = false

    if(!logado){ 
        console.log("acesso negado")
    } else {
        console.log("acesso permitido")
    }


    const numero = 8 

    const ehPar = numero % 2 === 0;

    if (ehPar === true) {
        console.log("Numero par");
    } else {
        console.log ("Numero impar");
    }


    const nota = 8
    const frequencia = 90 

    if (nota >= 6 && frequencia >= 75) {
        console.log("Aluno APROVADO")
    } else {
        console.log("Aluno REPROVADO")
    }