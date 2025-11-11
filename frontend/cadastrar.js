const API = "http://localhost:3000/alunos"
const inputNome = document.getElementById("nome")
const inputCpf = document.getElementById("cpf")
const inputCep = document.getElementById("cep")
const inputUf = document.getElementById("uf")
const inputRua = document.getElementById("rua")
const inputNumero = document.getElementById("numero")
const inputComplemento = document.getElementById("complemento")
const formAluno = document.getElementById("form-aluno")

async function salvar(e) {
    e.preventDefault();
    console.log("Salvando aluno");
    const nome = inputNome.value.trim();
    const cpf = inputCpf.value.trim();
    const cep = inputCep.value.trim();
    const uf = inputUf.value.trim();
    const rua = inputRua.value.trim();
    const numero = inputNumero.value.trim();
    const complemento = inputComplemento.value.trim();
    if(!nome && !cpf && !numero){
        alert("Gentileza preencher os campos obrigatórios!")
    }
    const novoAluno = {
        nome, cpf, cep, uf, rua, numero, complemento
    }
    try {
        const requisição = await fetch(API,{
            method: "POST",
            headers:{"Content-Type" : "application/json"},
            body: novoAluno ? JSON.stringify(novoAluno) : undefined
        })
        if(requisição.status === 201){
            inputNome.value = ""
            inputCpf.value = ""
            inputCep.value = ""
            inputUf.value = ""
            inputRua.value = ""
            inputNumero.value = ""
            inputComplemento.value = ""
        }else console.log("erro")

    } catch (error) {
        console.error(error)
    }
    carregarTabela()
}
formAluno.addEventListener("submit", salvar)

