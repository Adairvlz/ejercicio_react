import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

function Navbar() {
    const { favorites } = useFavorites();

    return (
        <nav className="navbar">
            <h2>NBA Teams</h2>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/items">Equipos</Link>
                <Link to="/favorites">Favoritos</Link>
            </div>
        </nav>
    );
}

export default Navbar;