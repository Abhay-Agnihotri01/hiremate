import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { isUserLoggedIn, logoutUser } from "../utils/api";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const isLoggedIn = isUserLoggedIn();

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg print:hidden">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-white rounded-lg">
              <span className="text-blue-700 font-bold text-xl">RB</span>
            </div>
            <a href="https://hiremate-tau.vercel.app/" className="text-xl font-bold hover:text-blue-100 transition">
              HireMate.AI Dashboard
            </a>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {isLoggedIn && (
              <>
                <Link
                  to="/dashboard"
                  className={`font-medium hover:text-blue-100 transition ${
                    isActive("/dashboard") ? "text-blue-200 border-b-2 border-white pb-1" : ""
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/create"
                  className={`font-medium hover:text-blue-100 transition ${
                    isActive("/create") ? "text-blue-200 border-b-2 border-white pb-1" : ""
                  }`}
                >
                  Create Resume
                </Link>
              </>
            )}
          </div>

          {/* Auth Actions */}
          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="bg-white text-blue-700 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition shadow-md"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/"
                  className={`font-medium hover:text-blue-100 transition ${
                    isActive("/") ? "text-blue-200" : ""
                  }`}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-white text-blue-700 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition shadow-md"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button (Optional - can be expanded later) */}
          <button className="md:hidden text-white hover:text-blue-100 transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
