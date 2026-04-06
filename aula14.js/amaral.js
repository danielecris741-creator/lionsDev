const notas = [7, 8, 9, 5, 6, 10, 4, 8, 7, 9];

// a) media 
let soma = 0;
for (let i = 0; i < notas.length; i++) {
    soma += notas[i];
}
const media = soma / notas.length; 
console.log("Media:", media);

// b) maior e menor nota
let maior = Math.max(...notas);
let menor = Math.min(...notas);
console.log("Maior:", maior);
console.log("Menor:", menor);

// c) notas acima da media
let acimaMedia = 0;
for (let i = 0; i < notas.length; i++) {
    if (notas[i] > media) {
        acimaMedia++;
    }
}
console.log("Acima da Media:", notas);

// d) adicionar nova nota
notas.push(8);
console.log("Array atualizado", notas);

// e) notas reprovadas (abaixo de 8)
let reprovadas = 0;
for (let i = 0; i < notas.length; i++) {
    if (notas[i] < 8) {
        reprovadas
    }
}
console.log("Reprovadas:", reprovadas);