import MovieCard from "../components/MovieCard/MovieCard";
import { movies } from "../data/movies";

function Favorites () {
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