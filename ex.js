const readline = require("readline"); 
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,  
});

let numeroAleatorio
let numeroUsuario

numeroAleatorio = Math.floor(Math.random() * 10)

adiv()
function adiv() {
rl.question("Digite um numero ", input => {
    numeroUsuario = parseInt(input)

    if(numeroUsuario == numeroAleatorio) {
        console.log("voce acertou")
        rl.close() 
    } else {
        console.log("tente novamente")
        adiv()
    }
    
})
}  