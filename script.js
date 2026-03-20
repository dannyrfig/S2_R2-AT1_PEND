let lista = document.getElementById("lista");
let btnLista = document.getElementById("btnLista");
let mensagem = document.getElementById("mensagem");
let inputLista = document.getElementById("Lista");

btnLista.addEventListener("click", () => {

    if (inputLista.value === "") {

        mensagem.textContent = "Não tem nenhuma tarefa!";
        mensagem.className = "text-danger fw-bold text-center";

    } else {

        let li = document.createElement("li");
        li.className = "list-group-item";

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        li.appendChild(checkbox);
        li.append(" " + inputLista.value);

        checkbox.addEventListener("change", () => {
            li.style.textDecoration = checkbox.checked ? "line-through" : "none";
        });

        let btnRemover = document.createElement("button");
        btnRemover.textContent = " Remover";
        btnRemover.className = "btn btn-danger btn-sm float-end";

        btnRemover.addEventListener("click", () => {
            li.remove();
        });

        li.appendChild(btnRemover);

        lista.appendChild(li);

        mensagem.textContent = "Tarefa adicionada com sucesso!";
        mensagem.className = "text-success fw-bold text-center";

        inputLista.value = "";
    }

});