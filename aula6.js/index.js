

const numeros = [10,20,30,40,50]
console.log(numeros[3])

//! Criem uma condicional que compare dois valor de um array
//! E retorne o maior valor no console.log
//! Lembrando para acessar valores em um array devemos usar
//! os indices nomeDoArray[0]

if (numeros[0] > numeros[4]) {
    console.log(numeros[0])
} else {
    console.log(numeros[4])
}



const personagens = ['sherek', 'Fiona', 'Mickey', 'Spider man']

console.log(personagens.length) 

if(personagens.includes('Sherek')){

}
personagens.splice(1,1)

console.log(personagens)






const nome = "Felipe"

console.log("Boa noite," + nome)
console.log(`Boa noite ${nome} `)


const redline = require('redline')
const rl = redline.createInterface({
    input:Process.stdin;
    output: process.stdout
})

rl.setPrompt('Seu nome: Daniele')
rl.prompt()

console.log("Digite dois numeros")
let entradaUsuario = ''
let entradaUsuario2 = ''
rl.on('Line', (Imput2) => {

    entradausuario = parseFloat(imput)
console.log("Seu nome é " + entradaUsuario + entradaUsuario2)
}) 

console.log("Digite as notas das provas")
const prova1 = []
const prova2 = []
let nota1 = ''
let nota2 = ''
rl.on('Line', (input) => {
    nota1 = parseFloat(input)
    prova1.push(nota1)

rl.on('Line', (input2) => {

    nota2 = parseFloat(input2)
    prova2.push(nota2)

    const media = (prova1[0] + prova2[0]) / 2
    console.log(media) 
}})

