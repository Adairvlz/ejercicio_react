import { Link } from "react-router-dom";

function Home() {
    return (
        <section className="hero">
            <h1>NBA Teams Information</h1>
            <p>
                Aplicación en React para explorar equipos de la NBA usando rutas,
                estado global, consumo de API y componentes reutilizables.
            </p>

            <Link className="main-button" to="/items">
                Ver equipos
            </Link>
        </section>
    );
}

export default Home;