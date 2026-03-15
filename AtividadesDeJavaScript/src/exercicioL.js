// Elaborar um programa que efetue a leitura de três valores (A, B e C) e apresente como resultado final à soma dos quadrados dos três valores lidos.

let A = Number(prompt("Digite o valor de A: "));
let B = Number(prompt("Digite o valor de B: "));
let C = Number(prompt("Digite o valor de C: "));

let quadradoSoma = (A * A) + (B * B) + (C * C);

console.log("A soma dos quadrados dos valores é: " + quadradoSoma);