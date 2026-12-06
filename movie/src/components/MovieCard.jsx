import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useFavorites } from "../context/FavoritesContext";

function MovieCard({ movie }) {
    const { addFavorite, removeFavorite, isFavorite } = useFavorites();

    const favorite = isFavorite(movie.imdbID);

    const handleFavorite = () => {
        if (favorite) {
            removeFavorite(movie.imdbID);
        } else {
            addFavorite(movie);
        }
    };

    return (
        <div className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 transition duration-300 hover:-translate-y-2 hover:border-red-500/50">
            <button onClick={handleFavorite}
                    aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
                    className="absolute right-3 top-3 z-10 rounded-full bg-black/70 p-2.5 text-white backdrop-blur-sm transition hover:scale-110">
                        <Heart size={20} fill={favorite ? "currentColor" : "none"} className={favorite ? "text-red-500" : "text-white"} />
                    </button>
                    <Link to={`/movie/${movie.imdbID}`} className="block">
                        <div className="aspect-[2/3] overflow-hidden bg-zinc-800">
                            <img
                                src={
                                movie.Poster && movie.Poster !== "N/A"
                                ? movie.Poster
                                : "https://placehold.co/300x450/18181b/ffffff?text=No+Poster"
                                }
                                alt={movie.Title}
                                onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src =
                                "https://placehold.co/300x450/18181b/ffffff?text=No+Poster";
                                }}
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />

                        </div>
                        <div className="p-4">
                            <h3 className="truncate text-lg font-semibold text-white">
                                {movie.Title}
                            </h3>
                            <div className="mt-2 flex items-center justify-between text-sm text-zinc-400">
                                <span>{movie.Year}</span>
                                <span className="rounded-md bg-zinc-800 px-2 py-1 uppercase">
                                    {movie.Type}
                                </span>
                            </div>
                        </div>
                     </Link>
        </div>
    );
}

export default MovieCard;