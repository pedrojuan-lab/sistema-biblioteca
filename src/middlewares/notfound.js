function notFoundMiddleware(req, res) {
    res.status(404).json({
        mensagem: "Rota não encontrada!"
    })
}

module.exports = notFoundMiddleware
