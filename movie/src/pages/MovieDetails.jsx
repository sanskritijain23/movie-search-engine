import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieDetails } from "../services/movieApi";
import { ArrowLeft, Star } from "lucide-react";

function MovieDetails() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDetails = async () => {
          try {
            setLoading(true);
            setError("");
            const data = await getMovieDetails(id);
            setMovie(data);
          }
          catch (err){
            setError(err.message);
          }
          finally {
            setLoading(false);
          }
        };
        fetchDetails();
    }, [id]);
    if (loading) {
        return (
          <div className="min-h-screen bg-zinc-950 py-20 text-center text-zinc-400">
            Loading movie details...
          </div>
        );
    }
    if (error) {
      return (
        <div className="min-h-screen g-zinc-950 px-6 py-20 text-center text-red-500">
          {error}
          <div className="mt-6">
            <Link to="/" className="text-white underline">
               Back to Home
            </Link>
          </div>
        </div>

      );
    }

    if (!movie) return null;

    return (
      <div className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
        <div className="mx-auto max-w-6xl">
          <Link to="/" className="mb-8 inline-flex items-center gap-2 text-zinc-400 transition hover:text-red-500">
              <ArrowLeft size={18} />
              Back to Movies
          </Link>
          <div className="grid gap-10 md:grid-cols-[300px_1fr]">
            <div>
              <img src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://placehold.co/300x450/18181b/ffffff?text=No+Poster"
              } 
              alt = {movie.Title}
              className="w-full rounded-xl shadow-2xl"/>

            </div>
            <div>
              <h1 className="text-3xl font-bold md:text-5xl">
                {movie.Title}
              </h1>
              <p className="mt-3 text-zinc-400">
                {movie.Year} • {movie.Runtime} • {movie.Rated}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-red-500/10 px-4 py-2 text-sm text-red-400">
                  {movie.Genre}
                </span>
                <span className="flex items-center gap-2 text-yellow-400">
                  <Star size={18} fill="currentColor" />
                  {movie.imdbRating}/10
                </span>
              </div>
              <div className="mt-8">
                <h2 className="mb-3 text-xl font-semibold">Overview</h2>
                <p className="leading-7 text-zinc-300">
                  {movie.Plot}
                </p>
              </div>
              <div className="mt-8 space-y-4 text-sm">
                <p>
                  <span className="font-semibold text-white">Director: </span>
                  <span className="text-zinc-400">{movie.Director} </span>
                </p>
                <p>
                  <span className="font-semibold text-white">Actors: </span>
                  <span className="text-zinc-400">{movie.Actors} </span>
                </p>
                <p>
                  <span className="font-semibold text-white">Language: </span>
                  <span className="text-zinc-400">{movie.Language} </span>
                </p>
                <p>
                  <span className="font-semibold text-white">Awards: </span>
                  <span className="text-zinc-400">{movie.Awards} </span>
                </p>

              </div>
            </div>
          </div>
        </div>
      </div>
    );
}

export default MovieDetails;