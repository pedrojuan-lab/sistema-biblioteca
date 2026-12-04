const express = require("express")

const router = express.Router()

const livrosRoutes = require("./livrosRoutes")

router.use("/livros", livrosRoutes)

module.exports = router