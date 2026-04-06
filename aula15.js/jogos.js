// Importa o modulo readline
const readline = require('readline');

// Cria interface para entrada e saida
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout 
});

// 1. Gerar numero aleatorio (de 1 a 100)
const numeroSecreto = Math.floor(Math.random() * 100) + 1;

console.log("Tente adivinhar o numero (entre 1 e 100)!");

function perguntar() { 
    // 2. Receber entrada do usuario
    rl.question("Digite seu palpite: ", (resposta) =>{
        const palpite = Number(resposta);

        // 3. Verificar se o numero esta correto 
        if (palpite === numeroSecreto) {
            console.log("Muito baixo! Tente Novamente.");
            
            // 5. Parar quando acertar 
            rl.close();
        } else if (palpite < numeroSecreto) {
            console.log("Muito baixo! Tente novamente.");
            // 4. Repetir
            perguntar();
        } else {
            console.log("Muito alto! Tente novamente.");

            // 4. Repetir
            perguntar();
        }
    });
}

// Inicia o jogo
perguntar();