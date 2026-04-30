import PropTypes from "prop-types";

function SearchBar({ search, setSearch }) {
    return (
        <input
            className="search"
            type="text"
            placeholder="Buscar equipo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />
    );
}

SearchBar.propTypes = {
    search: PropTypes.string.isRequired,
    setSearch: PropTypes.func.isRequired,
};

export default SearchBar;