require("dotenv").config()
require("./config/db")

const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

const authRoutes =
require("./routes/authRoutes")

const questionRoutes =
require("./routes/questionRoutes")

const gameRoutes =
require("./routes/gameRoutes")

const rankingRoutes =
require("./routes/rankingRoutes")

const profileRoutes =
require("./routes/profileRoutes")


app.use("/api/auth", authRoutes)

app.use("/api/questions", questionRoutes)

app.use("/api/games", gameRoutes)

app.use("/api/ranking", rankingRoutes)

app.use("/api/profile", profileRoutes)

app.get("/", (req, res) => {
    res.send("API REALMIND funcionando")
})

const PORT = 3000

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`)
})

const db = require("./config/db")

app.get("/usuarios", (req, res) => {

    const query = "SELECT * FROM Usuario"

    db.query(query, (err, result) => {

        if (err) {
            return res.status(500).json(err)
        }

        res.json(result)
    })
})