const API = "http://localhost:3000/alunos"

async function excluir(inputID) {
    if(inputID){
        if(confirm(`Deseja apagar o registro ${inputID}?`))
        {
            console.log(inputID)
            const resposta = await fetch(API + `/${inputID}`, {
            method: "DELETE",
            body: JSON.stringify(inputID)
            })
            
        }else return
    }
}

async function carregarTabela() {
    try {
        const resposta = await fetch(API);
        const alunos = await resposta.json();
        console.log(alunos)
        const tbody = document.getElementById("tbody")
        tbody.innerHTML = "<tr><td colspan='10'>Carregando...</td></tr>"
        tbody.innerHTML = "";
        tbody.innerHTML = alunos.map(a =>
            `<tr>
                <td>${a.id}</td>
                <td>${a.nome}</td>
                <td>${a.cpf}</td>
                <td>${a.cep}</td>
                <td>${a.uf}</td>
                <td>${a.rua}</td>
                <td>${a.numero}</td>
                <td>${a.complemento}</td>
                <td>
                <button><a href="editar.html?id=${a.id}">Editar</a></button>
                <button onclick="excluir(${a.id})" id="btnExcluir" type="submit">Excluir</button>
                </td>
            </tr>`
        ).join("");
    } catch (error) {
        console.error(error.message)
    }
}
console.log("app.js funcionando");
carregarTabela();

