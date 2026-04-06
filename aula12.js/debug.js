function multiplicar(a, b)
{
    let resultado = a - b;
    return resultado;
}

const quatroVezesCinco = multiplicar(4, 5)
console.log(quatroVezesCinco);

const prompt = require("prompt-sync")();

let alunos = [];

// 1. Cadasrtrar Aluno
function cadastrasALuno() {
    const nome = prompt("Nome: ");
    const idade = Number(prompt("Idade: "));
    const curso = prompt("Curso: ");
    const nota = Number(prompt("Nota: "));

    const aluno = { nome, idade, curso, nota };
    alunos.push(aluno);

    console.log("Aluno cadastrado com sucesso!");
}

// 2. Pesquisar por nome
function PesquisarPornome() {
    constresultado = prompt("Digita o nome: "). toLowerCase();

    constresultado = alunoss.filter(a =>
        a.nome.toLowerCase().inclusides(busca)
        );

        console.table(resultado);
}

// 3. Listar todos
function listarTodos() {
    console.table(alunos);
}

// 4. Excluir aluno
function excluirALuno() {
    const nome = prompt("Nome do aluno para excluir: "). toLowerCase();
    alunos = alunos.filter(a =>
        a.nome.tolowerCase() !== nome
        );
        console.log("Aluno excluido (se existia)");
}

// 5. Maior nota
function maiorNota() {
    if (alunos.length === 0) {
        console.log("Nenhum aluno cadastrado.");
        return;
    }
}
    let maior = alunos[0];

    for (let aluno of alunos) {
        if (aluno.nota > maior.nota) {
            maior = aluno;
        }
    }
    console.log("Aluno com maior nota:");
    console.table([maior]);

// 6. Media das notas
function mediaNOtas() {
    if (alunos.length === 0) {
        console.log("Nenhum aluno cadastrado.");
        return;
    }
}

    let soma = 0;

    for (let aluno of alunos) {
        soma += aluno.nota;
    }
    
    const media = soma / aluno.length;
    
    console.log("Media das notas", media.toFixed(2));

    // Menu 
    function menu() {
        let opcao;

        do {
            console.clear();
            console.log("\n==== MENU ====");
            console.log("1 - Cadastrar Aluno");
            console.log("2 - Pesquisar Por Nome");
            console.log("3 - Listar Todos");
            console.log("4 - Excluir um Aluno");
            console.log("5 - Maior Nota");
            console.log("6 - Media das NOtas");
            console.log("0 - SAIR");
            
            opcao = Number(prompt("Escolha uma opcao: "));
          
            switch (opcao) {
                case 1:
                    cadastrasALuno();
                    break;
                case 2:
                    PesquisarPornome();
                    break;
                case 3:
                    listarTodos();
                    break;
                case 4:
                    excluirALuno();
                    break;
                case 5:
                    maiorNota();
                    break;
                case 6:
                    mediaNotas;
                    break;
                case 0:
                    console.log("Saindo...");
                    break;
                default:
                    console.log("Opcao invalida!");
            }

            if (opcao !== 0 ) {
                prompt ("Pressione ENTER para continuar...");
            }

        } while (opcao !== 0);
    }
     
    // Iniciar programa
    menu();


    