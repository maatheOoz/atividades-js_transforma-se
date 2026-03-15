// Elaborar um programa que efetue a apresentação do valor da conversão em dólar de um valor lido em real. O programa deve solicitar o valor da cotação do dólar e também a quantidade de reais disponível com o usuário, para que seja apresentado o valor em moeda americana.

let cotacaoDolar = Number(prompt("Digite a cotação do dólar (R$): "));
let quantidadeReais = Number(prompt("Digite a quantidade de reais que você possui: "));

let valorDolar = quantidadeReais / cotacaoDolar;

console.log("O valor em dólares é: US$ " + valorDolar.toFixed(2));