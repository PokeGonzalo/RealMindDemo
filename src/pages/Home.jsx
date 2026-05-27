import { useNavigate } from "react-router-dom"

import "../styles/home.css"

function Home() {

    const navigate = useNavigate()

    const categories = [

        "adivinanzas",

        "matematicos",

        "logica",

        "graficos"
    ]

    const selectCategory = (category) => {

        navigate(`/game/${category}`)
    }

    return (

        <div className="home-container">

            <div className="home-card">

                <h1 className="home-title">
                    REALMIND
                </h1>

                <p className="home-subtitle">
                    Elige una categoría
                </p>

                <div className="category-list">

                    {
                        categories.map((category) => (

                            <button

                                key={category}

                                className="category-btn"

                                onClick={() =>
                                    selectCategory(category)
                                }
                            >

                                {category}

                            </button>
                        ))
                    }

                    {/* BOTON RANKING */}

                    <button

                        className="category-btn"

                        onClick={() =>
                            navigate("/ranking")
                        }
                    >

                        Ver Ranking

                    </button>

                    <button

    className="category-btn"

    onClick={() =>
        navigate("/profile")
    }
>

    Mi Perfil

</button>

                </div>

            </div>

        </div>
    )
}

export default Home