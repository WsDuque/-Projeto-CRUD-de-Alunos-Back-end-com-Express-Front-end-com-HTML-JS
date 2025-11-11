const urlParametro = new URLSearchParams(window.location.search)
const id = urlParametro.get("id")
const formAluno = document.getElementById("form-aluno")
const inputID = document.getElementById("id")
inputID.value = id;
const API =  "http://localhost:3000/alunos"

async function carregarAluno() {
    if(!id){
        alert("Nenhum aluno encontrado")
        return
    }
    const resposta = await fetch(`${API}/${id}`);
    const ALUNO = await resposta.json();
    const inputNome = document.getElementById("nome").value = ALUNO[0].nome;
    const inputCpf = document.getElementById("cpf").value = ALUNO[0].cpf;
    const inputCep = document.getElementById("cep").value = ALUNO[0].cep;
    const inputUf = document.getElementById("uf").value = ALUNO[0].uf;
    const inputRua = document.getElementById("rua").value = ALUNO[0].rua;
    const inputNumero = document.getElementById("numero").value = ALUNO[0].numero;
    const inputComplemento = document.getElementById("complemento").value = ALUNO[0].complemento;
}

async function salvar(e) {
    e.preventDefault();
    console.log("Salvando aluno");
    const id = document.getElementById("nome").value;
    const nome = document.getElementById("cpf").value;
    const cpf = document.getElementById("cep").value;
    const cep = document.getElementById("uf").value;
    const uf = document.getElementById("uf").value;
    const rua = document.getElementById("rua").value;
    const numero = document.getElementById("numero").value;
    const complemento = document.getElementById("complemento").value;
    if(!nome && !cpf && !numero){
        alert("Gentileza preencher os campos obrigatórios!")
    }
    const altAluno = {
        id, nome, cpf, cep, uf, rua, numero, complemento
    }
    try {
        const requisição = await fetch(API,{
            method: "POST",
            headers:{"Content-Type" : "application/json"},
            body: altAluno ? JSON.stringify(altAluno) : undefined
        })
        if(requisição.status === 201){
            console.log(altAluno)
        }else console.log("erro")
    } catch (error) {
        console.error(error)
    }
}
carregarAluno()
formAluno.addEventListener("submit", salvar)