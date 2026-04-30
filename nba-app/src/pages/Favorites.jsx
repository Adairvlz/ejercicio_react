import TeamCard from "../components/TeamCard";
import { useFavorites } from "../context/FavoritesContext";

function Favorites() {
    const { favorites } = useFavorites();

    return (
        <section>
            <h1>Mis equipos favoritos</h1>

            {favorites.length === 0 ? (
                <p>No tienes equipos favoritos todavía.</p>
            ) : (
                <div className="grid">
                    {favorites.map((team) => (
                        <TeamCard key={team.id} team={team} />
                    ))}
                </div>
            )}
        </section>
    );
}

export default Favorites;