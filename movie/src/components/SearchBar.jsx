import { useState } from "react";
import { Search, X } from "lucide-react";

function SearchBar({ onSearch }) {
    const [query, setQuery] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        if(!query.trim()) return;
        onSearch(query.trim());
    };
    const handleClear = () => {
        setQuery("");
        onSearch("");
    }
    return (
        <form 
           onSubmit={handleSubmit}
           className="flex w-full max-w-2xl items-center gap-3 rounded-full border border-white/10 bg-zinc-900 px-5 py-3 transition focus-within:border-red-500">
            <Search className="shrink-0 text-zinc-500" size={21}/>
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for movies..."
                className="min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-zinc-500"/>
                {query && (
                    <button 
                       type="button"
                       onClick={handleClear}
                       className="text-zinc-500 transition hover:text-white">
                            <X size={18}/>
                       </button>
                       
                )}
                <button 
                     type="submit"
                     className="rounded-full bg-red-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-700">
                        Search
                     </button>
           </form>
    );
}

export default SearchBar;