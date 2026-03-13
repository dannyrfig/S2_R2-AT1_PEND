let lista = document.getElementById("lista");
let btnLista = document.getElementById("btnLista");
let mensagem = document.getElementById("mensagem");
let inputLista = document.getElementById("Lista");

btnLista.addEventListener("click", () => {

    if (inputLista.value === "") {
        alert("Campos devem ser preenchidos obrigatoriamente");
    } else {

        let novoElemento = document.createElement("li");

        novoElemento.textContent = inputLista.value;

        lista.appendChild(novoElemento);

        inputLista.value = "";

        mensagem.textContent = "Item adicionado!";
        mensagem.className = "text-success fw-bold";
    }

});