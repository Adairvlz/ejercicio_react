# 🏀 NBA Teams App

Aplicación web construida con **React + Vite** que permite explorar los 30 equipos de la NBA, ver su detalle, buscarlos, navegar a uno aleatorio y guardar favoritos.

---

## 🎯 Nivel declarado: **Senior (100 pts)**

Este proyecto cumple con todos los requerimientos base, los requerimientos Mid y los tres requerimientos Senior:

| Nivel | Requerimiento | Estado |
|-------|--------------|--------|
| **Base** | Proyecto generado con `npm create vite@latest` | ✅ |
| **Base** | `react-router-dom` v6 | ✅ |
| **Base** | Mínimo 3 rutas (`/`, `/items`, `/items/:id`) | ✅ |
| **Base** | Datos en espacio separado (no hardcodeados en componentes) | ✅ |
| **Base** | `useParams` en página de detalle | ✅ |
| **Base** | Navegación con `<Link>`, no con `<a>` | ✅ |
| **Base** | README con instrucciones | ✅ |
| **Mid** | Página 404 para rutas no encontradas | ✅ |
| **Mid** | Búsqueda/filtro en el listado | ✅ |
| **Mid** | Botón "equipo aleatorio" con `useNavigate` | ✅ |
| **Mid** | Componente reutilizable con props documentadas | ✅ |
| **Senior** | Estado global con Context API (favoritos) | ✅ |
| **Senior** | 3+ componentes con PropTypes definidos | ✅ |
| **Senior** | Consumo de API externa (BallDontLie API v1) | ✅ |

---

## 🚀 Cómo correr el proyecto

### Prerrequisitos

- Node.js `>= 18`
- npm `>= 9`

### 1. Clonar el repositorio

```bash
git clone https://github.com/Adairvlz/ejercicio_react.git
cd ejercicio_react/nba-app
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

El repositorio incluye un archivo `.env.example` con los nombres de las variables requeridas.
Cópialo y rellénalo con tus keys reales:

```bash
copy .env.example .env   # Windows
# cp .env.example .env   # Mac/Linux
```

Luego abre el `.env` y reemplaza los placeholders:

```env
VITE_BALLDONTLIE_KEY=tu_api_key_aqui
```

> Obtén tu API key gratuita en [balldontlie.io](https://www.balldontlie.io/).
>
> 🔑 **Key de evaluación académica** — úsala si solo quieres correr el proyecto para calificarlo:
>
> ```env
> VITE_BALLDONTLIE_KEY=3574b350-2708-4edd-ae2d-3769b3a1ca40
> ```
>
> ℹ️ Si no configuras ninguna key, la app igual funciona con datos locales de respaldo (fallback).

### 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

La app estará disponible en: [http://localhost:5173](http://localhost:5173)

---

## 🗂️ Estructura del proyecto

```
nba-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Barra de navegación principal
│   │   ├── SearchBar.jsx       # Input de búsqueda reutilizable
│   │   └── TeamCard.jsx        # Tarjeta de equipo reutilizable
│   ├── context/
│   │   └── FavoritesContext.jsx  # Context API para favoritos
│   ├── data/
│   │   └── fallbackTeams.js    # Datos locales de respaldo
│   ├── pages/
│   │   ├── Home.jsx            # Página principal /
│   │   ├── Items.jsx           # Listado de equipos /items
│   │   ├── ItemDetail.jsx      # Detalle de equipo /items/:id
│   │   ├── Favorites.jsx       # Favoritos /favorites
│   │   └── NotFound.jsx        # Página 404 *
│   ├── services/
│   │   └── nbaApi.js           # Lógica de consumo de API
│   ├── App.jsx                 # Configuración de rutas
│   ├── App.css                 # Estilos globales
│   └── main.jsx                # Punto de entrada
├── .env                        # Variables de entorno reales (NO subir — en .gitignore)
├── .env.example                # Plantilla con placeholders (sí se sube al repo)
└── package.json
```

---

## 🛣️ Rutas disponibles

| Ruta | Descripción |
|------|-------------|
| `/` | Home — presentación de la app |
| `/items` | Listado de todos los equipos NBA con búsqueda y equipo aleatorio |
| `/items/:id` | Detalle completo de un equipo (usa `useParams`) |
| `/favorites` | Equipos marcados como favoritos (estado global via Context) |
| `*` | Página 404 para cualquier ruta no definida |

---

## 🧩 Componentes reutilizables

### `<TeamCard team={team} />`

Tarjeta visual que muestra la información resumida de un equipo NBA. Incluye logo, nombre, ciudad, conferencia, división y botones de acción.

| Prop | Tipo | Requerida | Descripción |
|------|------|-----------|-------------|
| `team` | `object` | ✅ | Objeto con los datos del equipo |
| `team.id` | `number` | ✅ | Identificador único del equipo |
| `team.full_name` | `string` | ✅ | Nombre completo (ej. "Los Angeles Lakers") |
| `team.city` | `string` | ✅ | Ciudad del equipo |
| `team.conference` | `string` | ✅ | Conferencia: `"East"` o `"West"` |
| `team.division` | `string` | ✅ | División (ej. "Pacific") |
| `team.logo` | `string` | ❌ | URL del logo del equipo (opcional) |

---

### `<SearchBar search={search} setSearch={setSearch} />`

Input de búsqueda controlado para filtrar equipos en tiempo real.

| Prop | Tipo | Requerida | Descripción |
|------|------|-----------|-------------|
| `search` | `string` | ✅ | Valor actual del texto de búsqueda |
| `setSearch` | `function` | ✅ | Función para actualizar el estado de búsqueda |

---

### `<Navbar />`

Barra de navegación fija con enlaces `<Link>` a todas las secciones principales. Consume el contexto de favoritos para mostrar el conteo.

> No recibe props — obtiene su estado directamente del `FavoritesContext`.

---

## 🌐 Estado global — Context API

### `FavoritesContext`

Gestiona la lista de equipos favoritos del usuario de forma global, disponible en toda la app sin necesidad de prop drilling.

**Archivo:** `src/context/FavoritesContext.jsx`

**Valores expuestos por el contexto:**

| Valor | Tipo | Descripción |
|-------|------|-------------|
| `favorites` | `Array` | Lista de equipos marcados como favoritos |
| `toggleFavorite(team)` | `function` | Agrega o quita un equipo de favoritos |
| `isFavorite(id)` | `function` | Retorna `true` si el equipo con ese `id` es favorito |

**Uso en cualquier componente:**

```jsx
import { useFavorites } from "../context/FavoritesContext";

function MiComponente() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  // ...
}
```

---

## 🔌 Integración con API externa

### BallDontLie API v1

**Archivo:** `src/services/nbaApi.js`

La app consume la [BallDontLie API](https://www.balldontlie.io/) para obtener datos reales y actualizados de los 30 equipos NBA.

```
GET https://api.balldontlie.io/v1/teams?per_page=100
Authorization: <VITE_BALLDONTLIE_KEY>
```

**Respuesta mapeada:**

```json
{
  "id": 1,
  "abbreviation": "ATL",
  "city": "Atlanta",
  "conference": "East",
  "division": "Southeast",
  "full_name": "Atlanta Hawks",
  "name": "Hawks",
  "logo": "https://a.espncdn.com/i/teamlogos/nba/500/atl.png"
}
```

**Comportamiento con fallback:**

- ✅ Si la key es válida → datos reales desde la API
- ⚠️ Si la key no está configurada → datos locales (`fallbackTeams.js`)
- ⚠️ Si la API falla → datos locales como respaldo automático

---

## 📦 Dependencias principales

| Paquete | Versión | Uso |
|---------|---------|-----|
| `react` | ^19 | Librería UI |
| `react-dom` | ^19 | Renderizado en el DOM |
| `react-router-dom` | ^7 | Enrutamiento SPA |
| `prop-types` | ^15 | Validación de props en componentes |
| `vite` | ^6 | Bundler y servidor de desarrollo |

---

## 🎥 Demo

> Ver carpeta `/demo` en el repositorio — video mostrando las 3 rutas principales funcionando.

---

## 👤 Autor

**David Adair Velásquez** — UVG · Semestre 5 · Desarrollo Web

[![GitHub](https://img.shields.io/badge/GitHub-Adairvlz-181717?style=flat&logo=github)](https://github.com/Adairvlz)
