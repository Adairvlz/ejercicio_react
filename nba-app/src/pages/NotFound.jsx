import { Link } from "react-router-dom";

function NotFound() {
    return (
        <section className="hero">
            <h1>404</h1>
            <p>La ruta que estás buscando no existe.</p>
            <Link className="main-button" to="/">
                Volver al inicio
            </Link>
        </section>
    );
}

export default NotFound;