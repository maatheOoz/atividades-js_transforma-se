// Elaborar um programa que efetue a leitura de três valores (A,B e C) e apresente como resultado final o quadrado da soma dos três valores lidos.

let A = Number(prompt("Digite o valor de A: "));
let B = Number(prompt("Digite o valor de B: "));
let C = Number(prompt("Digite o valor de C: "));

let soma = A + B + C;
let quadradoSoma = soma * soma;

console.log("O quadrado da soma dos valores é: " + quadradoSoma);