const db = require("../config/db")

// ======================
// PERFIL USUARIO
// ======================

const getProfile = (req, res) => {

    const { id } = req.params

    const query = `
        SELECT

            u.nombre,
            u.email,

            p.nombrePlan AS plan,

            COUNT(pa.idPartida)
                AS partidasJugadas,

            COALESCE(
                SUM(pa.puntajeTotal),
                0
            ) AS puntajeTotal,

            COALESCE(
                MAX(pa.puntajeTotal),
                0
            ) AS mejorPuntaje

        FROM Usuario u

        INNER JOIN planpago p
            ON u.idPlan = p.idPlan

        LEFT JOIN Partida pa
            ON u.idUsuario = pa.idUsuario

        WHERE u.idUsuario = ?

        GROUP BY u.idUsuario
    `

    db.query(query, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err)
        }

        res.json(result[0])
    })
}

module.exports = {
    getProfile
}