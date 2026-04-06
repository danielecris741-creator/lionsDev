const numero = 10 

if (numero % 5 === 0) {
    console.log(`O numero ${numero} é divisivel por 5`);
  }  else {
    console.log(`O numero ${numero} nao é divisivel por 5`);
    }

    let numeros = [1,2,3,4,5,6,7,8,9,10];
    let impares = [];

    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 !== 0) {
        impares.push(numeros[i]);
    }
}

console.log(impares);

// const numeros = [27, 10, 3, 0, 20, 5, 6, 3];

// //adiciona mais um numero (ex: sua idade)
// numeros.push(18);

// const pares = [];
// const impares = [];

// for (let i = 0; i < numeros.length; i++) {
//     if (numeros[i] % 2 === 0) {
//         pares.push(numeros[i]);
//     } else {
//         impares.push(numeros[i]);
//     }
// }
// console.log("Pares:", pares);
// console.log("Impares:", impares);

// const numeros = [27, 10, 3, 0, 20, 5, 6, 3];

// //adiciona mais um numero (ex: sua idade)
// numeros.push(18);

// const pares = [];
// const impares = [];

// for (let i = 0; i < numeros.length; i++) {
//     if (numeros[i] % 2 === 0) {
//         pares.push(numeros[i]);
//     } else {
//         impares.push(numeros[i]);
//     }
// }
// console.log("Pares:", pares);
// console.log("Impares:", impares);
