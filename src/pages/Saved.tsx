import { useMovies } from "../context/MovieContext";
import type { Movie } from "../context/MovieContext";

const MovieList = ({
  title,
  movies,
  onRemove,
}: {
  title: string;
  movies: Movie[];
  onRemove: (id: number) => void;
}) => (
  <div>
    <h2>{title}</h2>
    {movies.length === 0 ? (
      <p>No has agregado películas aún.</p>
    ) : (
      <div>
        {movies.map((movie) => (
          <div key={movie.id}>
            <img src={movie.image} alt={movie.title} />
            <h4>{movie.title}</h4>
            <p>
              {movie.genre} · {movie.year}
            </p>
            <button onClick={() => onRemove(movie.id)}>Eliminar</button>
          </div>
        ))}
      </div>
    )}
  </div>
);

export const Saved = () => {
  const { favorites, watchLater, removeFavorite, removeWatchLater } =
    useMovies();

  return (
    <div>
      <h1>Mis Películas Guardadas</h1>
      <MovieList
        title="Favoritos"
        movies={favorites}
        onRemove={removeFavorite}
      />
      <MovieList
        title="Ver más tarde"
        movies={watchLater}
        onRemove={removeWatchLater}
      />
    </div>
  );
};
