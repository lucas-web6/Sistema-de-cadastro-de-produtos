
let formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    let nome = document.getElementById("nome").value;

    let preco = document.getElementById("preco").value;

    if (nome == "" || preco == "") {

        alert("Preencha todos os campos!");

    } else if (Number(preco) <= 0) {

        alert("Digite um preço válido!");

    } else {

        let lista = document.getElementById("lista");

        let produto = document.createElement("li");

        produto.textContent = nome + " - R$ " + Number(preco).toFixed(2);

        let excluir = document.createElement("button");

        excluir.textContent = "Excluir";

        excluir.addEventListener("click", function() {

            produto.remove();

        });

        produto.appendChild(excluir);

        lista.appendChild(produto);

        formulario.reset();

    }

});
