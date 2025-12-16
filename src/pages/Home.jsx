import "../css/Home.css";
import MovieCard from "../components/MovieCard";
import { getMovies } from "../services/api";
import { useState, useEffect } from "react";
function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getMovies("popular");
        setMovies(popularMovies);
      } catch (error) {
        console.log(error);
        setError("Failed to load movies. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    loadPopularMovies();
  }, []);
  const handleSearch = async (e) => {
    e.preventDefault();
    if(!searchQuery.trim()) return

    setLoading(true);
    try{
        const searchResults = await getMovies(searchQuery);
        setMovies(searchResults);
        setError(null);
    } catch (error) {
        console.log(error);
        setError("Failed to load search results. Please try again later.");
      } finally {
        setLoading(false);
      }
    setSearchQuery(searchQuery);
  };
  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
      {error && <div className="error-message">{error}</div>}
      {loading ? (
        <div className="loading-message">Loading movies...</div>
      ) : (
        <div className="movies-grid">
          {movies.map(
            (movie) =>
              movie.title
                .toLowerCase()
                .startsWith(searchQuery.toLowerCase()) && (
                <MovieCard movie={movie} key={movie.id} />
              )
          )}
        </div>
      )}
    </div>
  );
}

export default Home;
