const express = require("express")

const app = express()

const mainRoutes = require("./routes/mainRoutes")

const logMiddleware = require("./middlewares/log")
const notFoundMiddleware = require("./middlewares/notFound")
const errorMiddleware = require("./middlewares/error")

app.use(express.json())

app.use(logMiddleware)

app.use(mainRoutes)

app.get("/", (req, res) => {
    res.redirect("/livros")
})

app.use(notFoundMiddleware)

app.use(errorMiddleware)

const PORT = 3000

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})
