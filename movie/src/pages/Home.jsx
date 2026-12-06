import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import MovieGrid from "../components/MovieGrid";
import { searchMovies  } from "../services/movieApi";
import { Search } from "lucide-react";


function Home() {
    const [searchTerm, setSearchTerm] = useState("batman");
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect (() => {
        const fetchMovies = async () => {
            try {
                setLoading(true);
                setError("");
                const data = await searchMovies(searchTerm);
                setMovies(data);
            }
            catch (err) {
                setMovies([]);
                setError(err.message);
            }
            finally {
                setLoading(false);
            }
        };
        fetchMovies();

    }, [searchTerm]);

    return (
        <div className="min-h-screen bg-zinc-950 px-6 py-12 text-white">
            <div className="mx-auto max-w-7xl">
                <div className="mb-10 text-center">
                    <h1 className="text-4xl font-bold md:text-5xl">
                        Discover Your Next{" "}
                        <span className="text-red-500">Favorite Movie</span>
                    </h1>
                    <p className="mt-4 text-zinc-400">
                        Explore movies and find something worth watching.
                    </p>
                </div>
                <div className="m-12 flex justify-center">
                    <SearchBar onSearch={setSearchTerm} />
                </div>
                {loading && (
                    <p className="text-center text-zinc-400">
                        Loading movies...
                    </p>
                )}
                {error && (
                    <p className="text-center text-red-500">
                        {error}
                    </p>
                )}
                {!loading && !error && (
                    <section>
                        <div className="mb-6">
                            <h2 className="text-2xl font-semibold">
                                Search Results
                            </h2>
                            <p className="mt-2 text-zinc-400">
                                Found {movies.length} movies
                            </p>
                        </div>
                        <MovieGrid movies={movies} />
                    </section>
                )}
            </div>
        </div>
    );
}

export default Home;