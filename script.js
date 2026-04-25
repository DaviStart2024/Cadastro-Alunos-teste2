function pegarNome(){
    return document.getElementById("nomeInput").value;
}

function pegarIdade(){
     return document.getElementById("idadeInput").value;
}

function pegarEmail(){
     return document.getElementById("emailInput").value;
}

function pegarCurso(){
    
     return document.getElementById("CursosAluno").value;
}
function mostrarMensagem(){
    return document.getElementById("Mensagem");
}


let MensagemParaExibir = mostrarMensagem();

function sistema(){
   
let nome = pegarNome();
let idade = pegarIdade();
let curso = pegarCurso();
let email = pegarEmail();
   
  if (nome.trim() === "" && idade.trim() === "") {
    MensagemParaExibir.innerHTML = "Você deixou o campo nome e idade vazios";
}
else if (nome.trim() === "") {
    MensagemParaExibir.innerHTML = "Você deixou o campo nome vazio";
}
else if (idade.trim() === "") {
    MensagemParaExibir.innerHTML = "Você deixou o campo idade vazio";
}
else if (!email.includes("@")) {
    MensagemParaExibir.innerHTML = "O Email não contém @";
}
else {
    MensagemParaExibir.innerHTML = "Dados enviados";
     console.log("Nome do aluno: " + nome, "Idade do aluno: " + idade, "Curso do aluno: " + curso, "Email do aluno: "+ email);

}
}


