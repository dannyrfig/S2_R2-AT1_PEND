let lista = document.getElementById("lista");
let btnLista = document.getElementById("btnLista");
let mensagem = document.getElementById("mensagem");
let inputLista = document.getElementById("Lista");

btnLista.addEventListener("click", () => {

    if (inputLista.value === "") {

        mensagem.textContent = "Não tem nenhuma tarefa!";
        mensagem.className = "text-danger fw-bold";

    } else {

        let novoElemento = document.createElement("li");

        novoElemento.textContent = inputLista.value;

        lista.appendChild(novoElemento);

        mensagem.textContent = "Tarefa adicionada com sucesso!";
        mensagem.className = "text-success fw-bold";

        inputLista.value = ""; 
    }

});