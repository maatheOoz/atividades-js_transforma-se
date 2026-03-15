// Calcular e apresentar o valor do volume de uma lata de óleo, utilizando a fórmula: Volume *Raio * Altura 2 ←π

let raio = Number(prompt("Digite o raio da lata: "));
let altura = Number(prompt("Digite a altura da lata: "));

let volume = Math.PI * (raio * raio) * altura;

console.log("O volume da lata de óleo é: " + volume);