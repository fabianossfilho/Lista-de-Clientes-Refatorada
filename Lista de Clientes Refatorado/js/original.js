//Selecionar lista ul com os clientes
const clientes = document.getElementById("listaClientes");

//Fazer requisição GET para a API externa 
fetch("https://crudcrud.com/api/e1428a57352341d4a7fdc268cd6008e3/info")
    .then(resposta => resposta.json())
    .then((listaDeClientes) => {
        
        listaDeClientes.forEach(info => {
            //Cria elemento
            const item = document.createElement("li");
            item.innerHTML = `${info.nome} | ${info.email} &nbsp <button onclick="deleta('${info._id}')">X</button>`;
            clientes.appendChild(item);
        })
    })
    .catch(erro => console.error("Erro na requisição:", erro));

//Botão adicionar cliente
document.getElementById("add").addEventListener("click", () => {

    //Pegar as informações dos inputs
    const nome = document.getElementById("nome").value;
    const mail = document.getElementById("email").value;

    //Fazer requisição de POST para a API externa
    fetch("https://crudcrud.com/api/e1428a57352341d4a7fdc268cd6008e3/info", {
        method: "POST",
        headers: {
            "Content-Type": "application/JSON"
        },
        body: JSON.stringify({nome: nome, email: mail})
    })
        .then(resposta => resposta.json())
        .then((clientes) => {
            //Cria elemento
            const item = document.createElement("li");
            item.innerHTML = `${info.nome} | ${info.email} &nbsp <button onclick="deleta('${info._id}')">X</button>`;
            clientes.appendChild(item);
        })
    
        //Reload da página
        location.reload();
})

const idDel = `${info._id}`

function deleta(idDel){
    fetch(`https://crudcrud.com/api/e1428a57352341d4a7fdc268cd6008e3/info/${idDel}`, {
        method: "DELETE"
    })
}