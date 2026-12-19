import MovieCard from "../components/MovieCard/MovieCard";
// import AddMovieForm from "../components/AddMovieForm/AddMovieForm";
import { useMovies } from "../context/MoviesContext";

function Library() {
  const { movies } = useMovies();

  return (
    <>
      <div className="grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} {...movie} />
        ))}
      </div>
    </>
  );
}

export default Library;