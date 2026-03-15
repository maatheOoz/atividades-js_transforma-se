// Ler quatro números inteiros e apresentar o resultado da adição e multiplicação, baseando-se na utilização do conceito da propriedade distributiva. Ou seja, se forem lidas as variáveis A, B, C, e D, devem ser somadas e multiplicadas A com B, A com C e A com D. Depois B com C, B com D e por fim C com D. Perceba que será necessário efetuar seis operações de adição e seis operações de multiplicação e apresentar doze resultados de saída.

let A = Number(prompt("Digite o valor de A: "));
let B = Number(prompt("Digite o valor de B: "));
let C = Number(prompt("Digite o valor de C: "));
let D = Number(prompt("Digite o valor de D: "));

// Adições
let somaAB = A + B;
let somaAC = A + C;
let somaAD = A + D;
let somaBC = B + C;
let somaBD = B + D;
let somaCD = C + D;

// Multiplicações
let multAB = A * B;
let multAC = A * C;
let multAD = A * D;
let multBC = B * C;
let multBD = B * D;
let multCD = C * D;

// Resultados
console.log("Resultados das adições: ");
console.log("A + B =", somaAB);
console.log("A + C =", somaAC);
console.log("A + D =", somaAD);
console.log("B + C =", somaBC);
console.log("B + D =", somaBD);
console.log("C + D =", somaCD);

console.log("Resultados das multiplicações: ");
console.log("A * B =", multAB);
console.log("A * C =", multAC);
console.log("A * D =", multAD);
console.log("B * C =", multBC);
console.log("B * D =", multBD);
console.log("C * D =", multCD);