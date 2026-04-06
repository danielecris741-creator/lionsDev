//! Ex 4 
// Crie um programa que verifique se um numero 
// esta dentro de um inrtervalo,
// considerando que ele deve ser maior que 10
// e menor que 50

const numero = "25"

if (numero > 10 && numero < 50){
    console.log("Seu numero esta dentro do intervalo")
} else {
    console.log("Seu numero esta fora do intervalo.")
}

//!Ex 5
// Um produto pode ser comprado se estiver disponivel em 
// estoque e o cliente tiver saldo suficiente

const emEstoque = true
const saldoCliente = 150 
const precoProduto = 100

if (emEstoque && saldoCliente >= precoProduto) {
    console.log("Compra realizada com sucesso!")
} else {
    console.log("Nao foi possivel realizar a compra")
}

// ex 6
// crie um programa que verifique se
// uma pessoa pode votar
// considerando que ela deve ter 16 anos ou
//mais e titulo de leitor

let idade = 18
let temTitulo = true 

if (idade >= 16 && temTitulo) {
    console.log ("Pode votar.")
 } else {
    console.log("Nao pode votar.")
 } 

 