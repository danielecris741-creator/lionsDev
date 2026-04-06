const numeros = [27, 10, 3, 0, 20, 5, 6, 3];

//adiciona mais um numero (ex: sua idade)
numeros.push(18);

const pares = [];
const impares = [];

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
        pares.push(numeros[i]);
    } else {
        impares.push(numeros[i]);
    }
}
console.log("Pares:", pares);
console.log("Impares:", impares);