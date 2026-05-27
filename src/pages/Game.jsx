import { useEffect, useState } from "react"

import {
    useParams,
    useNavigate
} from "react-router-dom"

import "../styles/game.css"

function Game() {

    const { categoria } = useParams()

    const navigate = useNavigate()

    const [questions, setQuestions] =
        useState([])

    const [currentQuestion, setCurrentQuestion] =
        useState(0)

    const [score, setScore] =
        useState(0)

    const [timeLeft, setTimeLeft] =
    useState(15)

    const [selectedAnswer, setSelectedAnswer] =
    useState(null)

    const [showFeedback, setShowFeedback] =
    useState(false)

    const [gameId, setGameId] =
        useState(null)

    const [gameFinished, setGameFinished] =
        useState(false)

    // ======================
    // USUARIO
    // ======================

    const user =
        JSON.parse(
            localStorage.getItem("user")
        )

    // ======================
    // INICIAR PARTIDA
    // ======================

    useEffect(() => {

        // Crear partida

        fetch(
            "http://localhost:3000/api/games/start",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({

                    idUsuario:
                        user.idUsuario,

                    modoJuego:
                        categoria
                })
            }
        )

        .then((response) =>
            response.json()
        )

        .then((data) => {

            setGameId(data.idPartida)
        })

        // ======================
        // CARGAR PREGUNTAS
        // ======================

        fetch(
            `http://localhost:3000/api/questions/${categoria}`
        )

        .then((response) =>
            response.json()
        )

        .then((data) => {

            setQuestions(data)
        })

    }, [])

    useEffect(() => {

    // Si terminó el juego
    if (
        currentQuestion >= questions.length
    ) {
        return
    }

    // Timer

    const timer = setInterval(() => {

        setTimeLeft((prev) => {

            // Tiempo terminado

            if (prev <= 1) {

                clearInterval(timer)

                // Pasar pregunta

                setCurrentQuestion((old) =>
                    old + 1
                )

                return 15
            }

            return prev - 1
        })

    }, 1000)

    return () =>
        clearInterval(timer)

}, [currentQuestion, questions])

    // ======================
    // FINALIZAR PARTIDA
    // ======================

    const finishGame = async (finalScore) => {

        if (gameFinished) return

        setGameFinished(true)

        await fetch(
            "http://localhost:3000/api/games/finish",
            {
                method: "PUT",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({

                    idPartida: gameId,

                    puntajeTotal: finalScore
                })
            }
        )
    }

    // ======================
    // RESPONDER
    // ======================

    const handleAnswer = async (respuesta) => {

    // Evitar doble click

    if (showFeedback) return

    setSelectedAnswer(
        respuesta.idRespuesta
    )

    setShowFeedback(true)

    let newScore = score

    // Correcta

    if (respuesta.correcta) {

        newScore += 10

        setScore(newScore)
    }

    // Esperar feedback visual

    setTimeout(async () => {

        // Última pregunta

        if (
            currentQuestion + 1 >=
            questions.length
        ) {

            await finishGame(newScore)
        }

        setCurrentQuestion(
            currentQuestion + 1
        )

        setTimeLeft(15)

        setSelectedAnswer(null)

        setShowFeedback(false)

    }, 1000)
}

    // ======================
    // CARGANDO
    // ======================

    if (questions.length === 0) {

        return <h1>Cargando...</h1>
    }

    // ======================
    // FIN DEL JUEGO
    // ======================

    if (
        currentQuestion >=
        questions.length
    ) {

        return (

            <div className="game-container">

                <div className="game-card">

                    <h1 className="end-title">
                        Juego terminado
                    </h1>

                    <h2 className="final-score">
                        Puntaje: {score}
                    </h2>

                    <button

                        className="answer-btn"

                        onClick={() =>
                            navigate("/home")
                        }
                    >

                        Volver al menú

                    </button>

                </div>

            </div>
        )
    }

    const question =
        questions[currentQuestion]

    return (

        <div className="game-container">

            <div className="game-card">

                <div className="timer">
                    {timeLeft}s
                </div>

                <div className="score">
                    Puntaje: {score}
                </div>

                <div className="category">
                    {categoria.toUpperCase()}
                </div>

                <h1 className="question">
                    {question.pregunta}
                </h1>

                <div className="answers">

                    {
                        question.respuestas.map(
                            (respuesta) => (

                            <button

    key={
        respuesta.idRespuesta
    }

    className={`

        answer-btn

        ${
            showFeedback &&
            respuesta.correcta
                ? "correct"
                : ""
        }

        ${
            showFeedback &&
            selectedAnswer ===
            respuesta.idRespuesta &&
            !respuesta.correcta

                ? "wrong"
                : ""
        }
    `}

    disabled={showFeedback}

    onClick={() =>
        handleAnswer(respuesta)
    }
>

    {
        respuesta.textoRespuesta
    }

</button>
                        ))
                    }

                </div>

            </div>

        </div>
    )
}

export default Game