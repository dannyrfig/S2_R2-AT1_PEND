let lista = document.getElementById("lista");
let btnLista = document.getElementById("btnLista");
let mensagem = document.getElementById("mensagem");
let inputLista = document.getElementById("Lista");

btnLista.addEventListener("click", () => {

    if (inputLista.value === "") {

        mensagem.textContent = "Não tem nenhuma tarefa!";
        mensagem.className = "text-danger fw-bold text-center";

    } else {

        let novoElemento = document.createElement("li");
        novoElemento.className = "list-group-item d-flex justify-content-between align-items-center";

        let texto = document.createTextNode(inputLista.value);

        let btnRemover = document.createElement("button");

        btnRemover.textContent = "Remover";
        btnRemover.className = "btn btn-danger btn-sm";

        btnRemover.addEventListener("click", () => {
            novoElemento.remove();
        });

        novoElemento.appendChild(texto);
        novoElemento.appendChild(btnRemover);

        lista.appendChild(novoElemento);

        mensagem.textContent = "Tarefa adicionada com sucesso!";
        mensagem.className = "text-success fw-bold text-center";

        inputLista.value = "";
    }

});