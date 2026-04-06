const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin
    output: process.stdout
}); 

// Numero aleatorio entre 1 e 100
const numeroSecreto = Math.floor(Math.random() * 100) + 1;

let tentativas = 0;
const maxTentativas = 10;

console.log("Bem-vindo ao jogo de adivinhação!");
console.log("Tente adivinhar um numero entre 1 e 100");

// Função para pedir palpite 
function pedirPalpite() {
    rl.question("Digite seu palpite: ", (resposta) => {
        let palpite = parseInt(resposta);
        tentativas++;

        // Verifica se é numero valido
        if (isNaN(palpite) || palpite > 100) {
            console.log("Numero invalido! Digite entre 1 e 100.");
            return pedorPalpite();
        }

        // Switch para comparar
        switch (true) {
            case palpite < numeroSecreto:
                console.log("Muito abaixo!");
                break:

                default:
                    console.log("Muito Alto!"); 
                    break;

                
                }
    })
}