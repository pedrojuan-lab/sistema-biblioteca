const express = require("express")

const router = express.Router()

const {
    listarLivros,
    cadastrarLivro,
    buscarLivro,
    editarLivro,
    excluirLivro
} = require("../controllers/livrosControllers")


router.get("/", async (req, res) => {
    const livros = await listarLivros()
    res.json(livros)
})


router.get("/:id", async (req, res) => {
    const livro = await buscarLivro(req.params.id)

    if (!livro) {
        return res.status(404).json({
            mensagem: "Livro não encontrado!"
        })
    }

    res.json(livro)
})


router.post("/", async (req, res) => {
    const { titulo, autor, ano } = req.body

    if (!titulo || !autor || !ano) {
        return res.status(400).json({
            mensagem: "Preencha todos os campos!"
        })
    }

    const livro = await cadastrarLivro(req.body)

    res.status(201).json({
        mensagem: "Livro cadastrado!",
        livro
    })
})


router.put("/:id", async (req, res) => {
    const livro = await editarLivro(req.params.id, req.body)

    if (!livro) {
        return res.status(404).json({
            mensagem: "Livro não encontrado!"
        })
    }

    res.json({
        mensagem: "Livro atualizado!",
        livro
    })
})


router.delete("/:id", async (req, res) => {
    const resultado = await excluirLivro(req.params.id)

    if (!resultado) {
        return res.status(404).json({
            mensagem: "Livro não encontrado!"
        })
    }

    res.json({
        mensagem: "Livro excluído!"
    })
})

module.exports = router
