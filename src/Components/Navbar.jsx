import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CiShoppingCart } from "react-icons/ci";
import { BiRegistered } from "react-icons/bi";
import { BsSunFill, BsMoonFill } from "react-icons/bs";

import { UserContext } from "../Context/UserContext";
import { ThemeContext } from "../Context/ThemeContext";
import { CartContext } from "../Context/CartContext";

const Navbar = () => {
  const { user, logout } = useContext(UserContext);
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const { cartlength } = useContext(CartContext);

  return (
    <nav
      className={`sticky top-0 z-50 px-4 md:px-8 py-4 shadow-md transition-colors
        ${darkMode ? "bg-gray-900 text-amber-50" : "bg-amber-50 text-gray-900"}`}
    >
      <div className="flex justify-between items-center">

        {/* 🍔 Logo */}
        <Link to="/" className="text-2xl md:text-3xl font-extrabold tracking-wide">
          🍔 Burger
          <span className={darkMode ? "text-amber-400" : "text-red-600"}>Hub</span>
        </Link>

        {/* 🔗 Links */}
        <div className="flex items-center gap-3 md:gap-6">
          <Link to="/" className={`font-medium transition hover:${darkMode ? "text-amber-400" : "text-red-600"}`}>
            Home
          </Link>

          {/* Admin Links */}
          {user?.isAdmin && (
            <>
              <Link to="/admin" className={`font-medium transition hover:${darkMode ? "text-amber-400" : "text-red-600"}`}>
                Admin
              </Link>
              <Link to="/admin/orders" className={`font-medium transition hover:${darkMode ? "text-amber-400" : "text-red-600"}`}>
                Orders
              </Link>
            </>
          )}

          {/* User Orders */}
          {user && !user.isAdmin && (
            <Link to="/orders" className={`font-medium transition hover:${darkMode ? "text-amber-400" : "text-red-600"}`}>
              My Orders
            </Link>
          )}

          {/* 👤 Auth */}
          {user ? (
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${darkMode ? "bg-gray-800 text-amber-400" : "bg-white text-gray-800"}`}>
                👋 {user.username}
              </span>
              <button
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className={`px-4 py-1.5 rounded-lg font-semibold transition
                  ${darkMode ? "bg-amber-500 text-gray-900 hover:bg-amber-400" : "bg-red-600 text-white hover:bg-red-700"}`}
              >
                Login
              </Link>
              <Link
                to="/register"
                className={`px-4 py-1.5 rounded-lg flex items-center gap-1 font-semibold transition
                  ${darkMode ? "bg-amber-600 text-white hover:bg-amber-500" : "bg-amber-500 text-white hover:bg-amber-600"}`}
              >
                <BiRegistered />
                Register
              </Link>
            </>
          )}

          {/* 🛒 Cart */}
          <Link to="/cart" className="relative">
            <CiShoppingCart size={30} />
            {cartlength > 0 && (
              <span className={`absolute -top-1 -right-2 w-5 h-5 text-xs rounded-full flex items-center justify-center
                ${darkMode ? "bg-amber-500 text-gray-900" : "bg-red-600 text-white"}`}>
                {cartlength}
              </span>
            )}
          </Link>

          {/* 🌙 Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg border transition
              ${darkMode ? "border-gray-600 hover:bg-gray-700" : "border-gray-300 hover:bg-gray-800 hover:text-white"}`}
          >
            {darkMode ? <BsSunFill /> : <BsMoonFill />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
