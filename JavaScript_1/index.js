/*
//EXERCICIO 1 
const nameUser = window.prompt("Digite o seu nome")
const lastNameUser = window.prompt("Digite o seu sobrenome")
const userStudy = window.prompt("Digite o seu campo de estudo")
let currentYear = 2025
let userYearBorn = window.prompt("Digite o seu ano de nascimento")

window.alert(
  "Nome: " + nameUser + " " + lastNameUser +
  "\nAno de nascimento: " + (currentYear - userYearBorn) +
  "\nCampo de estudo: " + userStudy
);

let valor1 = window.prompt("Digite o primeiro valor: ")
let valor2 = window.prompt("Digite o segundo valor valor: ")

valor1 = parseFloat(valor1);
valor2 = parseFloat(valor2);

window.alert(
    "Soma do valor:" + valor1 + " e " + valor2 + " é: " + (valor1 + valor2) +
    "\nSubtraçao do valor:" + valor1 + " e " + valor2 + " é: " + (valor1 - valor2) +
    "\nMultiplicação do valor:" + valor1 + " e " + valor2 + " é: " + (valor1 * valor2) +
    "\nDivisão do valor:" + valor1 + " e " + valor2 + " é: " + (valor1 / valor2) 
)
*/

//EXERCICIO 2 
const vehicle1_name = window.prompt("Digite o nome do primeiro veiculo");
let vehicle1_maxSpeed = window.prompt("Digite a velocidade maxima do primeiro veiculo");

const vehicle2_name = parseFloat(window.prompt("Digite o nome do segundo veiculo"));
let vehicle2_maxSpeed = parseFloat(window.prompt("Digite a velocidade maxima do primeiro veiculo"));


if (vehicle1_maxSpeed > vehicle2_maxSpeed) {
     window.alert("O primeiro veiculo e mais rapido")
}else if (vehicle2_maxSpeed > vehicle1_maxSpeed){
    window.alert("O segundo veiculo e mais rapido")
}else{window.alert("A velocidade maxima dos veiculos sao iguais")}


