import 'dotenv/config'
import express from 'express'
import router from './src/router/cliente.js'
import routera from './src/router/atendimento.js'
import database from './src/Config/database.js';

const app = express();
app.use(express.json())

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', process.env.FRONTEND_URL || '*')
    res.header('Access-Control-Allow-Headers', 'Content-Type')
    res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS')
    if (req.method === 'OPTIONS') {
        res.sendStatus(204)
        return
    }
    next()
})

app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" })
})
app.use("/api/cliente", router)
app.use("/api/atendimento", routera)

const port = Number(process.env.PORT || 3000)
app.listen(port, () => {
    console.log(`Servidor ouvindo na porta ${port}`)
})

database.db
    .sync({ force: false })
    .then(() => {
        console.log("Banco de dados sincronizado")
    })
    .catch((error) => {
        console.error("Banco de dados indisponivel:", error.message)
    })