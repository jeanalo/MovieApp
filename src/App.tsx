import { Routes, Route, Link } from "react-router-dom";
import { Catalogue } from "./pages/Catalogue";
import { Saved } from "./pages/Saved";
import { MovieProvider } from "./context/MovieContext";

function App() {
  return (
    <MovieProvider>
      <nav>
        <Link to="/catalogue">Catálogo</Link>
        {" | "}
        <Link to="/saved">Guardadas</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Catalogue />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/saved" element={<Saved />} />
      </Routes>
    </MovieProvider>
  );
}

export default App;
