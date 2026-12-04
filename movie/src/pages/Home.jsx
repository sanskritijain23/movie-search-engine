import { useState } from "react";
import SearchBar from "../components/SearchBar";

function Home() {
    const [searchTerm, setSearchTerm] = useState("");
    return (
        <div className="min-h-screen bg-zinc-950 px-6 py-16 text-white">
            <div className="mx-auto flex max-w-5xl flex-col items-center gap-8">
                <div className="text-center">
                    <h1 className="text-5xl font-bold">
                        Discover Your Next 
                        <span className="text-red-500"> Favorite Movie</span>
                    </h1>
                    <p className="mt-4 text-zinc-400">
                        Search through thousands of movies and find your next watch.
                    </p>
                </div>
                <SearchBar onSearch={setSearchTerm}/>
                {searchTerm && (
                    <p className="text-zinc-400">
                        You searched for: <span className="text-red-500">{searchTerm}</span>
                    </p>
                )}
            </div>
        </div>
    );
}

export default Home;