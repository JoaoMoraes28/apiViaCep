'use strict'

const cep = document.getElementById('cep')
const endereco = document.getElementById('endereco')
const numero = document.getElementById('numero')
const bairro = document.getElementById('bairro')
const cidade = document.getElementById('cidade')
const estado = document.getElementById('estado')

async function pesquisarCep(dados) {
    let url = `https://viacep.com.br/ws/${dados}/json/`
    let response = await fetch(url)
    let infoCep = await response.json()
    return infoCep
}

async function preencherCampos() {
    let infoCep = await pesquisarCep(event.target.value)
    endereco.value = infoCep.logradouro
    bairro.value = infoCep.bairro
    cidade.value = infoCep.localidade
    estado.value = infoCep.uf
}

cep.addEventListener('focusout', preencherCampos)