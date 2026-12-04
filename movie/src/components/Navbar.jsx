import { Link, NavLink } from "react-router-dom";
import { Clapperboard, Heart, Home, Search } from "lucide-react";

function Navbar() {
    return (
        <nav className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/90 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <Link to="/" className="flex items-center gap-2">
                    <Clapperboard className="text-red-500" size={28}/>
                    <span className="text-2xl font-bold tracking-tight">
                        Movie<span className="text-red-500">Mania</span>
                    </span>
                </Link>
                <div className="flex items-center gap-8">
                    <NavLink 
                       to="/"
                       className={({ isActive }) =>
                       `flex items-center gap-2 text-sm font-medium transition ${
                            isActive ? "text-red-500" : "text-zinc-400 hover:text-white"
                       }`
                    }>
                        <Home size={18}/>
                        Home
                    </NavLink>
                    <NavLink
                        to="/favorites"
                        className={({ isActive }) =>
                            `flex items-center gap-2 text-sm font-medium transition ${
                                isActive ? "text-red-500" : "text-zinc-400 hover:text-white"
                            }`
                        }>
                            <Heart size={18}/>
                            Favorites
                        </NavLink>

                        <button className="rounded-full border border-white/10 p-2 text-zinc-400 transition hover:border-red-500 hover:text-red-500">
                            <Search size={20}/>
                        </button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar;