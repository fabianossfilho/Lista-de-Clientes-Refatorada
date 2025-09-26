import { Cliente } from "./classes.js";

const listaClientes = document.getElementById("listaClientes");

// Renderiza um cliente na lista
function renderizarCliente(cliente) {
    const item = document.createElement("li");
    item.textContent = `${cliente.name} | ${cliente.email} `;

    const botao = document.createElement("button");
    botao.textContent = "X";
    botao.addEventListener("click", () => deleta(cliente.id));

    item.appendChild(botao);
    listaClientes.appendChild(item);
}

// Buscar clientes na API
export function getAPIexterna() {
    fetch("https://68d5ce0ae29051d1c0af9a16.mockapi.io/api/lista/clientes")
        .then(res => res.json())
        .then(lista => {
            listaClientes.innerHTML = ""; // limpa antes de renderizar
            lista.forEach(cliente => renderizarCliente(cliente));
        })
        .catch(console.error);
}

// Adicionar cliente
export function addCliente() {
    document.getElementById("add").addEventListener("click", () => {
        const nomeInput = document.getElementById("nome");
        const emailInput = document.getElementById("email");
        const nome = nomeInput.value.trim();
        const email = emailInput.value.trim();

        if (!nome || !email) {
            alert("Preencha nome e e-mail");
            return;
        }

        const novoCliente = new Cliente(nome, email);

        fetch("https://68d5ce0ae29051d1c0af9a16.mockapi.io/api/lista/clientes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: novoCliente.nome, email: novoCliente.email })
        })
        .then(res => res.json())
        .then(cliente => {
            renderizarCliente(cliente);
            // Limpar inputs após adicionar
            nomeInput.value = "";
            emailInput.value = "";
        })
        .catch(console.error);
    });
}

// Deletar cliente
export function deleta(id) {
    fetch(`https://68d5ce0ae29051d1c0af9a16.mockapi.io/api/lista/clientes/${id}`, {
        method: "DELETE"
    })
    //Atualizar Lista após o delete
    .then(() => getAPIexterna())
    .catch(console.error);
}
