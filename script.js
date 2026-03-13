let nomeUsuario = document.getElementById("nomeUsuario");
let mensagem = document.getElementById("mensagem");
let btnCadastro = document.getElementById("btnCadastro");

btnCadastro.addEventListener("click", () => {

    if (nomeUsuario.value === "") {
        alert("Campos devem ser preenchidos obrigatoriamente");
    } else {
        mensagem.innerText = `Bem vindo  ${nomeUsuario.value}`;
        mensagem.className = "text-success fw-bold";
    }

});