import MovieCard from "../components/MovieCard/MovieCard";
import { useMovies } from "../context/MoviesContext";

function Favorites () {
  const {movies} = useMovies()
  const favorites = movies.filter(movie => movie.liked)

  return (
    <div className="grid">
      {favorites.map((movie) => (
        <MovieCard key={movie.id} {...movie}/>
      ))}
    </div>
  )
}


export default Favorites;