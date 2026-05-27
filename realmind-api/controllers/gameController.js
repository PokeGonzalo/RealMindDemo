const db = require("../config/db")

// ======================
// CREAR PARTIDA
// ======================

const createGame = (req, res) => {

    const {
        idUsuario,
        modoJuego
    } = req.body

    const query = `
        INSERT INTO Partida
        (
            idUsuario,
            fechaInicio,
            modoJuego,
            idEstadoPartida
        )

        VALUES
        (
            ?,
            NOW(),
            ?,
            1
        )
    `

    db.query(
        query,
        [idUsuario, modoJuego],

        (err, result) => {

            if (err) {
                return res.status(500).json(err)
            }

            res.json({
                message:
                    "Partida creada",

                idPartida:
                    result.insertId
            })
        }
    )
}

// ======================
// FINALIZAR PARTIDA
// ======================

const finishGame = (req, res) => {

    const {
        idPartida,
        puntajeTotal
    } = req.body

    const query = `
        UPDATE Partida

        SET
            fechaFin = NOW(),
            puntajeTotal = ?,
            idEstadoPartida = 2

        WHERE idPartida = ?
    `

    db.query(
        query,
        [puntajeTotal, idPartida],

        (err, result) => {

            if (err) {
                return res.status(500).json(err)
            }

            res.json({
                message:
                    "Partida finalizada"
            })
        }
    )
}

// ======================
// OBTENER PARTIDAS
// ======================

const getGames = (req, res) => {

    const query = `
        SELECT *
        FROM Partida
    `

    db.query(query, (err, result) => {

        if (err) {
            return res.status(500).json(err)
        }

        res.json(result)
    })
}

module.exports = {
    createGame,
    finishGame,
    getGames
}