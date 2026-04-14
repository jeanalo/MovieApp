import { createContext, useState, useContext } from "react";

// Tipo de una película
export type Movie = {
  id: number;
  title: string;
  genre: string;
  year: number;
  image: string;
};

// Tipado del contexto
type MovieContextType = {
  favorites: Movie[];
  watchLater: Movie[];
  addFavorite: (movie: Movie) => void;
  removeFavorite: (id: number) => void;
  addWatchLater: (movie: Movie) => void;
  removeWatchLater: (id: number) => void;
};

// Crear el contexto
export const MovieContext = createContext<MovieContextType | null>(null);

// Hook personalizado para usar el contexto más fácil
export const useMovies = () => {
  const context = useContext(MovieContext);
  if (!context) throw new Error("useMovies debe usarse dentro de MovieProvider");
  return context;
};

// Provider
export const MovieProvider = ({ children }: { children: React.ReactNode }) => {
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [watchLater, setWatchLater] = useState<Movie[]>([]);

  const addFavorite = (movie: Movie) => {
    if (!favorites.find((m) => m.id === movie.id)) {
      setFavorites([...favorites, movie]);
    }
  };

  const removeFavorite = (id: number) => {
    setFavorites(favorites.filter((m) => m.id !== id));
  };

  const addWatchLater = (movie: Movie) => {
    if (!watchLater.find((m) => m.id === movie.id)) {
      setWatchLater([...watchLater, movie]);
    }
  };

  const removeWatchLater = (id: number) => {
    setWatchLater(watchLater.filter((m) => m.id !== id));
  };

  return (
    <MovieContext.Provider
      value={{ favorites, watchLater, addFavorite, removeFavorite, addWatchLater, removeWatchLater }}
    >
      {children}
    </MovieContext.Provider>
  );
};
