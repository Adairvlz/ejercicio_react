import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getTeams } from "../services/nbaApi";
import { useFavorites } from "../context/FavoritesContext";

function ItemDetail() {
    const { id } = useParams();
    const [team, setTeam] = useState(null);
    const { toggleFavorite, isFavorite } = useFavorites();

    useEffect(() => {
        getTeams().then((teams) => {
            const selectedTeam = teams.find((item) => item.id === Number(id));
            setTeam(selectedTeam);
        });
    }, [id]);

    if (!team) {
        return <h2>Equipo no encontrado</h2>;
    }

    return (
        <section className="detail">
            {team.logo && (
                <img className="detail-logo" src={team.logo} alt={team.full_name} />
            )}

            <div className="detail-content">
                <h1>{team.full_name}</h1>

                <div className="detail-info">
                    <p><strong>Ciudad</strong>{team.city}</p>
                    <p><strong>Abreviatura</strong>{team.abbreviation}</p>
                    <p><strong>Conferencia</strong>{team.conference}</p>
                    <p><strong>División</strong>{team.division}</p>
                </div>

                <div className="detail-actions">
                    <button onClick={() => toggleFavorite(team)}>
                        {isFavorite(team.id) ? "Quitar favorito" : "Agregar favorito"}
                    </button>

                    <Link to="/items">Volver al listado</Link>
                </div>
            </div>
        </section>
    );
}

export default ItemDetail;