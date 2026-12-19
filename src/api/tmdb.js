const KEY = import.meta.env.VITE_TMDB_KEY;


export async function searchMovies (query) {
    const url = `https://api.themoviedb.org/3/search/movie?api_key=${KEY}&query=${encodeURIComponent(query)}&language=uk-UA`
    const res = await fetch(url)
    const data = await res.json();
    return data.results
}