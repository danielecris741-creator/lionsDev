// Atividade 2

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const opcoes = ['Pedra', 'Papel', 'Tesoura'];

rl.question("Escolha: Pedra, Papel ou Tesoura: ", (escolhaUsuario) => {

    escolhaUsuario = escolhaUsuario.trim();

    const escolhaComputador = opcoes[Math.floor(Math.random() * 3)];

    let resultado = "";

    if (escolhaUsuario === escolhaComputador) {
        resultado = "Empate!";
    }
    else if (
        (escolhaUsuario === 'Pedra' && escolhaComputador === 'Tesoura') ||
        (escolhaUsuario === 'Papel' && escolhaComputador === 'Pedra') ||
        (escolhaUsuario === 'Tesoura' && escolhaComputador === "Papel")
    ) {
        resultado = "Voce venceu!";
    }
    else {
        resultado = "Voce perdeu!"
    }

    console.log("Computador:", escolhaComputador);
    console.log("Usuario:", escolhaUsuario);
    console.log("Resultado:", resultado);

    rl.close();
})