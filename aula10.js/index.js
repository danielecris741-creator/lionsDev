// Importa o prompt-snyc para ler dados do terminal 
const prompt = require('prompt-snyc')
();

// 1. Recebe o genero do filme console.log("Generos disponiveis:Ação, Comedia, Terror, Animação"); 
const genero = prompt("Digite o genero do filme escolhido: ")

// 2. Estrutura switch para verificar a sala
switch (genero) {
    case "Ação";
         console.log("sala 1");
        break;

    case "Comedia"; 
         console.log("sala 2");
         break;
    
    case "Terror":
        console.log("sala 3");
        break;

    case "Animação":
        console.log("sala 4");
        break;

    // Caso o usuario digite algo diferente das opções acima
  default:
        console.log("genero nao encontrado. Verifique as opções validas");
}

