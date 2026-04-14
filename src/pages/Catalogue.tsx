import { useMovies } from "../context/MovieContext";
import type { Movie } from "../context/MovieContext";
const MOVIES: Movie[] = [
  {
    id: 1,
    title: "Inception",
    genre: "Sci-Fi",
    year: 2010,
    image: "https://image.tmdb.org/t/p/w200/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
  },
  {
    id: 2,
    title: "The Dark Knight",
    genre: "Acción",
    year: 2008,
    image: "https://image.tmdb.org/t/p/w200/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  },
  {
    id: 3,
    title: "Interstellar",
    genre: "Sci-Fi",
    year: 2014,
    image: "https://image.tmdb.org/t/p/w200/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
  },
  {
    id: 4,
    title: "Parasite",
    genre: "Drama",
    year: 2019,
    image: "https://image.tmdb.org/t/p/w200/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
  },
  {
    id: 5,
    title: "Spirited Away",
    genre: "Animación",
    year: 2001,
    image: "https://image.tmdb.org/t/p/w200/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
  },
  {
    id: 6,
    title: "The Godfather",
    genre: "Drama",
    year: 1972,
    image: "https://image.tmdb.org/t/p/w200/3bhkrj58Vtu7enYsLegHnDmni69.jpg",
  },
  {
    id: 7,
    title: "Pulp Fiction",
    genre: "Thriller",
    year: 1994,
    image: "https://image.tmdb.org/t/p/w200/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
  },
  {
    id: 8,
    title: "The Matrix",
    genre: "Sci-Fi",
    year: 1999,
    image: "https://image.tmdb.org/t/p/w200/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
  },
];

export const Catalogue = () => {
  const { favorites, watchLater, addFavorite, addWatchLater } = useMovies();

  return (
    <div>
      <h1>Catálogo de Películas</h1>
      {MOVIES.map((movie) => {
        const isFav = favorites.some((m) => m.id === movie.id);
        const isWL = watchLater.some((m) => m.id === movie.id);

        return (
          <div key={movie.id}>
            <img src={movie.image} alt={movie.title} />
            <h3>{movie.title}</h3>
            <p>Género: {movie.genre}</p>
            <p>Año: {movie.year}</p>
            <button onClick={() => addFavorite(movie)} disabled={isFav}>
              {isFav ? "Ya en favoritos" : "Agregar a favoritos"}
            </button>
            <button onClick={() => addWatchLater(movie)} disabled={isWL}>
              {isWL ? "Ya en ver más tarde" : "Ver más tarde"}
            </button>
          </div>
        );
      })}
    </div>
  );
};
