import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import { FiLogIn, FiUserPlus, FiLogOut } from "react-icons/fi";
import { useAuth } from "../context/AuthContext"; // Assuming AuthContext is correctly implemented

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // State to manage mobile menu visibility
  const { auth, logout } = useAuth(); // Destructure auth state and logout function from AuthContext
  const navigate = useNavigate(); // Hook for programmatic navigation

  // Handles user logout, clears auth state, and navigates to home
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Toggles the mobile menu open/close state
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Function to apply dynamic classes to NavLinks based on their active state
  const navLinkClasses = ({ isActive }) =>
    `relative text-white hover:text-blue-200 transition-colors duration-300 ${
      isActive
        ? "font-semibold after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-blue-300" // Underline for active link
        : ""
    }`;

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-700 py-6 shadow-lg fixed top-0 left-0 w-full z-50 font-montserrat">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo/Link */}
        <Link to="/" className="text-white text-2xl font-bold tracking-wide">
          e-VoteNigeria
        </Link>

        {/* Desktop Navigation Links (hidden on small screens) */}
        <div className="hidden md:flex items-center space-x-8">
          <NavLink to="/candidates-list" className={navLinkClasses}>
            Candidates
          </NavLink>
          <NavLink to="/parties" className={navLinkClasses}>
            Parties
          </NavLink>
          <NavLink to="/elections" className={navLinkClasses}>
            Elections
          </NavLink>
          <NavLink to="/results" className={navLinkClasses}>
            Results
          </NavLink>

          {/* Conditional rendering for authenticated vs. unauthenticated users */}
          {auth?.user ? (
            <>
              {/* Display user's first name if authenticated */}
              <span className="text-white font-medium">Hello, {auth.user.fullName?.split(' ')[0]}</span> {/* Corrected to fullName */}
              <button
                onClick={handleLogout}
                className="flex items-center bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition-colors shadow-md"
              >
                <FiLogOut className="mr-2" /> Logout
              </button>
            </>
          ) : (
            <>
              {/* Login and Register buttons if not authenticated */}
              <NavLink
                to="/login"
                className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors shadow-md"
              >
                <FiLogIn className="mr-2" /> Log In
              </NavLink>
              <NavLink
                to="/register"
                className="flex items-center bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors shadow-md"
              >
                <FiUserPlus className="mr-2" /> Register
              </NavLink>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle Button (visible on small screens) */}
        <div className="md:hidden flex items-center space-x-4">
          <button
            onClick={toggleMenu}
            className="text-white focus:outline-none focus:ring-2 focus:ring-blue-300 rounded-md p-2"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay (conditionally rendered when isOpen is true) */}
      {isOpen && (
        <div className="fixed inset-0 bg-blue-900 bg-opacity-95 z-40 flex flex-col items-center justify-center space-y-8 md:hidden">
          {/* Close Menu Button */}
          <button
            onClick={toggleMenu}
            className="absolute top-6 right-6 text-white focus:outline-none focus:ring-2 focus:ring-blue-300 rounded-md p-2"
            aria-label="Close navigation menu"
          >
            <FaTimes size={32} />
          </button>

          {/* Mobile Navigation Links */}
          <NavLink to="/candidates-list" onClick={toggleMenu} className="text-white text-xl font-medium hover:text-blue-200 transition-colors duration-300">
            Candidates
          </NavLink>
          <NavLink to="/parties" onClick={toggleMenu} className="text-white text-xl font-medium hover:text-blue-200 transition-colors duration-300">
            Parties
          </NavLink>
          <NavLink to="/elections" onClick={toggleMenu} className="text-white text-xl font-medium hover:text-blue-200 transition-colors duration-300">
            Elections
          </NavLink>
          <NavLink to="/results" onClick={toggleMenu} className="text-white text-xl font-medium hover:text-blue-200 transition-colors duration-300">
            Results
          </NavLink>

          {/* Conditional rendering for authenticated vs. unauthenticated users in mobile menu */}
          {auth?.user ? (
            <>
              <span className="text-white text-lg">Hello, {auth.user.fullName?.split(' ')[0]}</span> {/* Corrected to fullName */}
              <button
                onClick={() => {
                  toggleMenu(); // Close menu before logging out
                  handleLogout();
                }}
                className="flex items-center bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition-colors shadow-md"
              >
                <FiLogOut className="mr-2" /> Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                onClick={toggleMenu} // Close menu when navigating
                className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors shadow-md"
              >
                <FiLogIn className="mr-2" /> Log In
              </NavLink>
              <NavLink
                to="/register"
                onClick={toggleMenu} // Close menu when navigating
                className="flex items-center bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors shadow-md"
              >
                <FiUserPlus className="mr-2" /> Register
              </NavLink>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
