let nome = prompt ('Qual o seu nome?');
let idade = prompt ('Quantos anos você tem?');
let linguagem = prompt ('Qual a linguagem de programação você está estudando?');

alert (`Olá ${nome}, você tem ${idade} anos e já está aprendendo ${linguagem}!`);

let resposta = prompt (`Você gosta de estudar ${linguagem}? responda com o numero 1 para sim ou 2 para não`);

if(resposta == 1){
    alert('Muito bom! Continue estudando e você terá muito sucesso.');
}else{
    alert("Ahh que pena... Já tentou aprender outras linguagens?");
}
