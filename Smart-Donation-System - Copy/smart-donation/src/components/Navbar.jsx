import { NavLink, Link, useNavigate } from "react-router-dom";
import { Heart, UtensilsCrossed, Home } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {

  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    const loggedIn = localStorage.getItem("isLoggedIn");

    if (savedUser && loggedIn) {
      setUser(savedUser);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        
        <div className="flex items-center gap-3">
          <div className="bg-orange-100 p-2 rounded-xl">
            <Heart className="text-orange-500" size={22} />
          </div>
          <h1 className="text-xl font-bold text-orange-500">
            SmartDonation
          </h1>
        </div>

        
        <div className="flex items-center gap-8 font-medium text-lg">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "flex items-center gap-1 text-orange-500"
                : "flex items-center gap-1 text-gray-600 hover:text-orange-500 transition"
            }
          >
            <Home size={18} />
            Home
          </NavLink>

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive
                ? "text-orange-500"
                : "text-gray-600 hover:text-orange-500 transition"
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/food"
            className={({ isActive }) =>
              isActive
                ? "flex items-center gap-1 text-orange-500"
                : "flex items-center gap-1 text-gray-600 hover:text-orange-500 transition"
            }
          >
            <UtensilsCrossed size={18} />
            Food
          </NavLink>

          <NavLink
            to="/blood"
            className={({ isActive }) =>
              isActive
                ? "flex items-center gap-1 text-orange-500"
                : "flex items-center gap-1 text-gray-600 hover:text-orange-500 transition"
            }
          >
            <Heart size={18} />
            Blood
          </NavLink>

        </div>

        
        {
          user ? (
            <div className="flex items-center gap-4">

              <p className="font-medium text-gray-700">
                Hi, <span className="text-orange-500">{user.firstName}</span>
              </p>

              <button
                onClick={handleLogout}
                className="border border-gray-300 px-4 py-2 rounded-xl hover:bg-gray-100"
              >
                Logout
              </button>

            </div>
          ) : (
            <Link
              to="/login"
              className="border border-orange-400 text-orange-500 px-5 py-2 rounded-xl hover:bg-orange-500 hover:text-white transition duration-300"
            >
              Login / Register
            </Link>
          )
        }

      </div>
    </nav>
  );
}