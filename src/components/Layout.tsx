import { NavLink, Outlet } from "react-router-dom";
import ProgressBar from "./ProgressBar";
import { Toaster } from "./ui/sonner";
import ScrollToTop from "./ScrollToTop";

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <NavLink to="/" className="font-bold text-xl">
            Pokédex
          </NavLink>
          <nav className="flex gap-6">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive
                  ? "text-red-500 font-semibold"
                  : "text-gray-600 hover:text-gray-900"
              }
            >
              All Pokémon
            </NavLink>
            <NavLink
              to="/pokedex"
              className={({ isActive }) =>
                isActive
                  ? "text-red-500 font-semibold"
                  : "text-gray-600 hover:text-gray-900"
              }
            >
              My Pokédex
            </NavLink>
          </nav>
        </div>
        <ProgressBar />
      </header>
      <main className="max-w-6xl mx-auto px-4 py-6">
        <Outlet />
      </main>

      <Toaster richColors />
      <ScrollToTop />
    </div>
  );
};

export default Layout;
