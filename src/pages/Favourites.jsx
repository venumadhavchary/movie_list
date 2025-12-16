import "../css/Favourites.css";
import MovieCard from "../components/MovieCard";
import { useMovieContext } from "../contexts/MovieContext";
function Favourites() {
  const { favourites } = useMovieContext();
  if (favourites) {
    return (
      <div className="favourites">
        <h2>Your Favourites</h2>
        <div className="movies-grid">
          {favourites.map(
            (movie) =>
               (
                <MovieCard movie={movie} key={movie.id} />
              )
          )}
        </div>
      </div>
    );
  }
  return (
    <div className="favourites-empty">
      <h2>No Favourite Movies</h2>
      <p> Start adding movies to your favourites and tehy will apear here</p>
    </div>
  );
}

export default Favourites;
