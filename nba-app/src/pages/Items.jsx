import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TeamCard from "../components/TeamCard";
import SearchBar from "../components/SearchBar";
import { getTeams } from "../services/nbaApi";

function Items() {
    const [teams, setTeams] = useState([]);
    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        getTeams().then((data) => {
            console.log(data);
            setTeams(data);
        });
    }, []);

    const filteredTeams = teams.filter((team) =>
        team.full_name.toLowerCase().includes(search.toLowerCase())
    );

    function goToRandomTeam() {
        const randomTeam = teams[Math.floor(Math.random() * teams.length)];
        navigate(`/items/${randomTeam.id}`);
    }

    return (
        <section>
            <div className="section-header">
                <h1>Equipos NBA</h1>
                <button onClick={goToRandomTeam}>Equipo aleatorio</button>
            </div>

            <SearchBar search={search} setSearch={setSearch} />

            <div className="grid">
                {filteredTeams.map((team) => (
                    <TeamCard key={team.id} team={team} />
                ))}
            </div>
        </section>
    );
}

export default Items;