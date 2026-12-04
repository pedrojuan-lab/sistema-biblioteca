const prompt = require("prompt-sync")()

const {
    listarLivros,
    cadastrarLivro,
    buscarLivro,
    editarLivro,
    excluirLivro
} = require("../controllers/livrosControllers")

async function menu() {
    let opcao = ""

    while (opcao !== "0") {
        console.log("\n==============================")
        console.log("       SISTEMA-BIBLIOTECA       ")
        console.log("==============================")
        console.log("1 - Cadastrar livro")
        console.log("2 - Listar livros")
        console.log("3 - Buscar livro")
        console.log("4 - Editar livro")
        console.log("5 - Excluir livro")
        console.log("0 - Sair")
        console.log("==============================")

        opcao = prompt("Escolha uma opção: ")

        if (opcao === "1") {
            const titulo = prompt("Título: ")
            const autor = prompt("Autor: ")
            const ano = prompt("Ano: ")

            if (!titulo || !autor || !ano) {
                console.log("Preencha todos os campos!")
            } else {
                const livro = await cadastrarLivro({
                    titulo,
                    autor,
                    ano
                })

                console.log("Livro cadastrado com sucesso!")
                console.log(livro)
            }

        } else if (opcao === "2") {
            const livros = await listarLivros()

            console.log("\n===== LIVROS CADASTRADOS =====")

            if (livros.length === 0) {
                console.log("Nenhum livro cadastrado.")
            }

            livros.forEach(livro => {
                console.log(`
                      ID: ${livro.id}
                      Título: ${livro.titulo}
                      Autor: ${livro.autor}
                      Ano: ${livro.ano}
                    ------------------------------`)
            })

        } else if (opcao === "3") {
            const id = prompt("Digite o ID: ")
            const livro = await buscarLivro(id)

            if (livro) {
                console.log("\nLivro encontrado:")
                console.log(livro)
            } else {
                console.log("Livro não encontrado!")
            }

        } else if (opcao === "4") {
            const id = prompt("Digite o ID do livro: ")
            const livro = await buscarLivro(id)

            if (!livro) {
                console.log("Livro não encontrado!")
            } else {
                const titulo = prompt("Novo título: ")
                const autor = prompt("Novo autor: ")
                const ano = prompt("Novo ano: ")

                const atualizado = await editarLivro(id, {
                    titulo,
                    autor,
                    ano
                })

                console.log("Livro atualizado com sucesso!")
                console.log(atualizado)
            }

        } else if (opcao === "5") {
            const id = prompt("Digite o ID do livro: ")
            const resultado = await excluirLivro(id)

            if (resultado) {
                console.log("Livro excluído com sucesso!")
            } else {
                console.log("Livro não encontrado!")
            }

        } else if (opcao === "0") {
            console.log("Sistema encerrado!")

        } else {
            console.log("Opção inválida!")
        }
    }
}

menu()
