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
        let texto = document.createTextNode(inputLista.value);

        let btnRemover = document.createElement("button");

        btnRemover.textContent = "Remover";
        btnRemover.className = "btn btn-danger";

        btnRemover.addEventListener("click", () => {
            novoElemento.remove();
        });

        novoElemento.appendChild(texto);
        novoElemento.appendChild(btnRemover);

        lista.appendChild(novoElemento);

        mensagem.textContent = "Tarefa adicionada com sucesso!";
        mensagem.className = "text-success fw-bold";

        inputLista.value = "";
    }

});