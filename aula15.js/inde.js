// Atividade 3

// Importa o modulo readline 
const readline = require('readline');

// Cria a interface de entrada e saida
const rl = readline.createInterface({
    input: process.stdin
});

// String com todos os caracteres possiveis
const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

// Pergunta o tamanho da senha
rl.question("Digite o tamanho da senha: ", (resposta) => {
    let comprimentoSenha = parseINT(resposta);

    let senha = "";

    // Gera a senha
    console.log("Senha garada:", senha);

    rl.close();
})