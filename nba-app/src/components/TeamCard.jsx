import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import { useFavorites } from "../context/FavoritesContext";

function TeamCard({ team }) {
    const { toggleFavorite, isFavorite } = useFavorites();

    return (
        <div className="card">
            {team.logo && (
                <img className="team-logo" src={team.logo} alt={team.full_name} />
            )}
            <h3>{team.full_name}</h3>
            <p>{team.city}</p>
            <p>{team.conference} Conference</p>
            <p>División: {team.division}</p>

            <div className="card-actions">
                <Link to={`/items/${team.id}`}>Ver detalle</Link>

                <button onClick={() => toggleFavorite(team)}>
                    {isFavorite(team.id) ? "Quitar favorito" : "Agregar favorito"}
                </button>
            </div>
        </div>
    );
}

TeamCard.propTypes = {
    team: PropTypes.shape({
        id: PropTypes.number.isRequired,
        full_name: PropTypes.string.isRequired,
        city: PropTypes.string.isRequired,
        conference: PropTypes.string.isRequired,
        division: PropTypes.string.isRequired,
    }).isRequired,
};

export default TeamCard;