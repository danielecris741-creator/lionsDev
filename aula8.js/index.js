const somaPares = 0;
const somaImpares = 0;
let totalPares = 0; 
let totalImpares = 0; 

let somaP = 0; 
let somaI = 0;

for(let i = 0; i <= 999; i++) {

    if (i % 2 === 0) {
        somaP += i; 
        totalImpares++;
    }
}

let mediaPares = somaP / totalPares; 
let mediaImpares = somaI / totalImpares;

console.log("Soma dos pares:", somaP); 
console.log("Soma dos impares:", somaI);

console.log("Total de pares:", totalPares);
console.log("Total de impares:", totalImpares);

console.log("Media dos pares:", mediaPares);
console.log("Media dos impares", mediaImpares);

if (somaP > somaI) {
    console.log("A soma dos numeros pares é maior.");
} else if (somaI > somaP) {
    console.log("A soma dos numeros imapres é maior.");
} else {
    console.log("As somas são iguais.");
}


