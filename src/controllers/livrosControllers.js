const fs = require("fs/promises")

const caminho = "./src/data/livros.json"

async function listarLivros() {
    const dados = await fs.readFile(caminho, "utf-8")
    return JSON.parse(dados)
}

async function cadastrarLivro(dados) {
    const livros = await listarLivros()

    const novoLivro = {
        id: livros.length + 1,
        titulo: dados.titulo,
        autor: dados.autor,
        ano: dados.ano
    }

    livros.push(novoLivro)

    await fs.writeFile(caminho, JSON.stringify(livros, null, 2))

    return novoLivro
}

async function buscarLivro(id) {
    const livros = await listarLivros()

    return livros.find(livro => livro.id === Number(id))
}

async function editarLivro(id, dados) {
    const livros = await listarLivros()

    const indice = livros.findIndex(livro => livro.id === Number(id))

    if (indice === -1) {
        return null
    }

    livros[indice] = {
        ...livros[indice],
        ...dados
    }

    await fs.writeFile(caminho, JSON.stringify(livros, null, 2))

    return livros[indice]
}

async function excluirLivro(id) {
    const livros = await listarLivros()

    const novosLivros = livros.filter(livro => livro.id !== Number(id))

    if (novosLivros.length === livros.length) {
        return false
    }

    await fs.writeFile(caminho, JSON.stringify(novosLivros, null, 2))

    return true
}

module.exports = {listarLivros, cadastrarLivro, buscarLivro, editarLivro, excluirLivro}
