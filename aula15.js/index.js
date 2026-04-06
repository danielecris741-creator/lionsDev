// Atividade 1

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Quantos lados tem o dado? ", (lados) => {
    lados = Numeber(lados);

    const resultado = Math.floor(Math.random() * lados) + 1;

    console.log("Resultado do dado:", resultado);

    rl.close();
})