import { useFavorites } from "../context/FavoritesContext";
import MovieGrid from "../components/MovieGrid";
import { Heart } from "lucide-react";

function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="min-h-screen bg-zinc-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10">
          <div className="flex items-center gap-3">
            <Heart className="text-red-500" size={30} />
            <h1 className="text-3xl font-bold md:text-4xl">
              My Favorites
            </h1>
          </div>

          <p className="mt-3 text-zinc-400">
            Your personal collection of favorite movies.
          </p>
        </div>

        {favorites.length === 0 ? (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 py-20 text-center">
            <Heart className="mx-auto mb-4 text-zinc-600" size={48} />

            <h2 className="text-xl font-semibold">
              No favorites yet
            </h2>

            <p className="mt-2 text-zinc-400">
              Explore movies and add your favorites using the heart icon.
            </p>
          </div>
        ) : (
          <>
            <p className="mb-6 text-zinc-400">
              {favorites.length} saved movies
            </p>

            <MovieGrid movies={favorites} />
          </>
        )}

      </div>
    </div>
  );
}

export default Favorites;