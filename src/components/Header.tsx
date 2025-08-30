import { useMemo } from "react";
import { NavLink, useLocation } from "react-router-dom";

const Header = () => {
  const { pathname } = useLocation();

  const isHome = useMemo(() => pathname === "/", [pathname]);

  console.log(isHome);

  return (
    <header className={isHome ? 'bg-[url(/bg.jpg)] bg-center bg-cover' : 'bg-slate-800'}>
      <div className="mx-auto container px-5 py-16">
        <div className="flex justify-between items-center">
          <div>
            <img src="/logo.svg" alt="logoType" className="w-32" />
          </div>
          <nav className="flex gap-4">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-orange-500 uppercase font-bold"
                  : "text-white uppercase font-bold"
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                isActive
                  ? "text-orange-500 uppercase font-bold"
                  : "text-white uppercase font-bold"
              }
            >
              Favorites
            </NavLink>
          </nav>
        </div>
        {isHome && (
          <form className="md:w-1/2 2xl:w-1/3 bg-orange-400 my-32 p-10 rounded-lg shadow space-y-6">
            <div className="space-y-4">
              <label
                htmlFor="ingredient"
                className="block text-white uppercase font-extrabold text-lg"
              >
                {" "}
                Name or Ingredients
              </label>
              <input
                type="text"
                name="ingredient"
                id="ingredient"
                className="p-3 w-full bg-white rounded-lg focus:outline-none"
                placeholder="Name or Ingredient "
              />
            </div>
            <div className="space-y-4">
              <label
                htmlFor="category"
                className="block text-white uppercase font-extrabold text-lg"
              >
                {" "}
               Category
              </label>
              <select
                name="category"
                id="category"
                className="p-3 w-full bg-white rounded-lg focus:outline-none"
              >
                <option value="">-- Selected --</option>
              </select>
            </div>
            <input type="submit" value="Searching recipes" className="cursor-pointer bg-orange-600 hover:bg-orange-700 text-white font-extrabold w-full p-2 rounded-lg uppercase" />
          </form>
        )}
      </div>
    </header>
  );
};

export default Header;
