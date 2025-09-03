import { Bell, User, Search } from "lucide-react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 w-full border-b bg-[#0b3b82]">
      <div className="relative mx-auto flex h-14 max-w-screen-2xl items-center gap-4 px-4 sm:px-6 text-white">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <img 
            src="https://www.popularbank.com/assets/images/logo-popular.svg" 
            alt="Popular Bank Logo" 
            className="h-8 w-auto"
          />
        </Link>

        <div className="absolute left-1/2 hidden w-64 -translate-x-1/2 items-center gap-3 rounded-full bg-white/10 px-3 py-1.5 text-sm text-white/90 ring-1 ring-white/20 backdrop-blur sm:flex md:w-80">
          <Search className="h-4 w-4 text-white/70" />
          <input
            placeholder="Search"
            className="w-full bg-transparent outline-none placeholder:text-white/70"
          />
        </div>


        <div className="ml-auto flex items-center gap-3">
          <button
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white shadow-sm ring-1 ring-white/20 hover:bg-white/20"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute -right-0.5 -top-0.5 inline-flex h-3 w-3 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-semibold text-white"></span>
          </button>
          <button
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0b3b82]"
            aria-label="Account"
          >
            <User className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
