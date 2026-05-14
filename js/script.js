// Código JavaScript Externo
// Configurar a cor do título 1 - H1
// const elmH1 = document.querySelector("#NomeID")
// const elmH1 = document.querySelector(".NomeClasse")
// Pega o elemento com a mesma REGRA de "SELETORES CSS"
const elmBody = document.querySelector("body")
const elmH1 = document.querySelector("h1")
// Pega o elemento pelo nome da Tag HTML - retorna uma Lista
const listaTodosP = document.getElementsByTagName("p")

elmBody.style.backgroundColor = "#000"
elmH1.style.color = "#ff0077"
listaTodosP[0].style.color = "#fff" 


// Fazer uma conta e apresentar o resultado na página e no console
let num01 = Number(prompt("Digite o primeiro valor para a soma: "))
let num02 = Number(prompt("Digite o segundo valor para a soma: "))

/*
Apresentar o resultado para o usuário
*/
alert(`A soma do valor ${num01} + ${num02} é ${num01+num02}`)

console.log(elmH1.innerText)