import { fallbackTeams } from "../data/fallbackTeams";

const BALLDONTLIE_KEY = import.meta.env.VITE_BALLDONTLIE_KEY;
const BASE_URL = "https://api.balldontlie.io/v1";

// Mapa de abreviatura → logo (ESPN CDN)
const LOGO_MAP = {
    ATL: "https://a.espncdn.com/i/teamlogos/nba/500/atl.png",
    BOS: "https://a.espncdn.com/i/teamlogos/nba/500/bos.png",
    BKN: "https://a.espncdn.com/i/teamlogos/nba/500/bkn.png",
    CHA: "https://a.espncdn.com/i/teamlogos/nba/500/cha.png",
    CHI: "https://a.espncdn.com/i/teamlogos/nba/500/chi.png",
    CLE: "https://a.espncdn.com/i/teamlogos/nba/500/cle.png",
    DAL: "https://a.espncdn.com/i/teamlogos/nba/500/dal.png",
    DEN: "https://a.espncdn.com/i/teamlogos/nba/500/den.png",
    DET: "https://a.espncdn.com/i/teamlogos/nba/500/det.png",
    GSW: "https://a.espncdn.com/i/teamlogos/nba/500/gs.png",
    HOU: "https://a.espncdn.com/i/teamlogos/nba/500/hou.png",
    IND: "https://a.espncdn.com/i/teamlogos/nba/500/ind.png",
    LAC: "https://a.espncdn.com/i/teamlogos/nba/500/lac.png",
    LAL: "https://a.espncdn.com/i/teamlogos/nba/500/lal.png",
    MEM: "https://a.espncdn.com/i/teamlogos/nba/500/mem.png",
    MIA: "https://a.espncdn.com/i/teamlogos/nba/500/mia.png",
    MIL: "https://a.espncdn.com/i/teamlogos/nba/500/mil.png",
    MIN: "https://a.espncdn.com/i/teamlogos/nba/500/min.png",
    NOP: "https://a.espncdn.com/i/teamlogos/nba/500/no.png",
    NYK: "https://a.espncdn.com/i/teamlogos/nba/500/ny.png",
    OKC: "https://a.espncdn.com/i/teamlogos/nba/500/okc.png",
    ORL: "https://a.espncdn.com/i/teamlogos/nba/500/orl.png",
    PHI: "https://a.espncdn.com/i/teamlogos/nba/500/phi.png",
    PHX: "https://a.espncdn.com/i/teamlogos/nba/500/phx.png",
    POR: "https://a.espncdn.com/i/teamlogos/nba/500/por.png",
    SAC: "https://a.espncdn.com/i/teamlogos/nba/500/sac.png",
    SAS: "https://a.espncdn.com/i/teamlogos/nba/500/sa.png",
    TOR: "https://a.espncdn.com/i/teamlogos/nba/500/tor.png",
    UTA: "https://a.espncdn.com/i/teamlogos/nba/500/uth.png",
    WAS: "https://a.espncdn.com/i/teamlogos/nba/500/wsh.png",
};

/**
 * Obtiene la lista de equipos NBA desde BallDontLie API.
 * Si la API falla o no hay key, usa los datos locales como fallback.
 * @returns {Promise<Array>} Lista de equipos con id, full_name, city, conference, division, abbreviation, logo
 */
export async function getTeams() {
    if (!BALLDONTLIE_KEY) {
        console.warn("VITE_BALLDONTLIE_KEY no definida — usando datos locales.");
        return fallbackTeams;
    }

    try {
        const response = await fetch(`${BASE_URL}/teams?per_page=100`, {
            headers: {
                Authorization: BALLDONTLIE_KEY,
            },
        });

        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const json = await response.json();

        // Mapear al mismo formato que usan los componentes
        return json.data.map((team) => ({
            id: team.id,
            abbreviation: team.abbreviation,
            city: team.city,
            conference: team.conference,
            division: team.division,
            full_name: team.full_name,
            name: team.name,
            logo: LOGO_MAP[team.abbreviation] ?? null,
        }));
    } catch (error) {
        console.error("Error al obtener equipos desde la API:", error);
        console.warn("Usando datos locales como fallback.");
        return fallbackTeams;
    }
}