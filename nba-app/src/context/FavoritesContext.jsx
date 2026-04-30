import { createContext, useContext, useState } from "react";
import PropTypes from "prop-types";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useState([]);

    function toggleFavorite(team) {
        const exists = favorites.some((item) => item.id === team.id);

        if (exists) {
            setFavorites(favorites.filter((item) => item.id !== team.id));
        } else {
            setFavorites([...favorites, team]);
        }
    }

    function isFavorite(id) {
        return favorites.some((item) => item.id === id);
    }

    return (
        <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
}

FavoritesProvider.propTypes = {
    children: PropTypes.node.isRequired,
};

export function useFavorites() {
    return useContext(FavoritesContext);
}