import express from "express"
import cors from "cors"
const app = express()

import { retornaMedicos } from './servico/servico.js'

app.use(cors())

app.get('/medicos' , async (req, res) => {
    const medicos = await retornaMedicos()
    res.json(medicos)
})

app.listen(8080, () =>{
    const data = new Date()
    console.log(`Servidor iniciado em: ${data}`)
})