import MovieCard from "./MovieCard";

function MovieGrid({ movies }) {
    if(! movies || movies.length === 0) {
        return (
            <p className="py-12 text-center text-zinc-400">
                No movies found. Try another search!
            </p>
        );
    }
    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {movies.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
            ))}
        </div>
    );
}

export default MovieGrid;