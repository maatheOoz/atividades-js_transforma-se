// Ler dois inteiros (variáveis A e B) e imprimir o resultado do quadrado da diferença do primeiro valor pelo segundo.

let A = Number(prompt("Digite o valor de A: "));
let B = Number(prompt("Digite o valor de B: "));

let diferenca = A - B;
let quadrado = diferenca * diferenca;

console.log("O quadrado da diferença A - B é: " + quadrado);