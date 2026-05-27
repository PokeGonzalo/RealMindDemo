import {
    useEffect,
    useState
} from "react"

import "../styles/profile.css"

function Profile() {

    const [profile, setProfile] =
        useState(null)

    const user =
        JSON.parse(
            localStorage.getItem("user")
        )

    useEffect(() => {

        fetch(
            `http://localhost:3000/api/profile/${user.idUsuario}`
        )

        .then((response) =>
            response.json()
        )

        .then((data) => {

            setProfile(data)
        })

    }, [])

    if (!profile) {

        return <h1>Cargando...</h1>
    }

    return (

        <div className="profile-container">

            <div className="profile-card">

                <h1 className="profile-title">
                    Perfil
                </h1>

                <div className="profile-info">

                    <p>
                        <strong>Usuario:</strong>
                        {" "}
                        {profile.nombre}
                    </p>

                    <p>
                        <strong>Email:</strong>
                        {" "}
                        {profile.email}
                    </p>

                    <p>
                        <strong>Plan:</strong>
                        {" "}
                        {profile.nombrePlan}
                    </p>

                    <p>
                        <strong>Partidas jugadas:</strong>
                        {" "}
                        {profile.partidasJugadas}
                    </p>

                    <p>
                        <strong>Puntaje total:</strong>
                        {" "}
                        {profile.puntajeTotal}
                    </p>

                    <p>
                        <strong>Mejor puntaje:</strong>
                        {" "}
                        {profile.mejorPuntaje}
                    </p>

                </div>

            </div>

        </div>
    )
}

export default Profile