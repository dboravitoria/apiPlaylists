const express = require('express')
const cors = require('cors')
const chalk = require('chalk')
const router = require('./routes')
const app = express()
const port = process.env.port || 8435

app.use(cors())
app.use(express.json())
app.use(router)

app.listen(port, ()=>{
    console.log(chalk.red.bold.italic(`Servidor rodando em http://localhost:${port}`))
})