import React from "react";
import { Link } from "react-router-dom";
import heroImg from "../../assets/cast2.png";
import { useAuth } from "../../context/AuthContext";

function HeroSection() {
  const { auth } = useAuth(); // Get the authentication state from the AuthContext

  // Determine if the user is logged in
  const isLoggedIn = auth && auth.user;

  return (
    <section className="bg-gray-200 py-12 md:py-24 text-center md:text-left font-inter">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4 gap-12">
        <div className="md:w-1/2">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-blue-800 leading-tight mb-4 md:mb-6">
            Your Voice, Your Future: Vote Online Securely
          </h1>
          <p className="text-md sm:text-lg md:text-xl text-gray-700 mb-8 md:mb-10">
            Participate in the democratic process from anywhere, ensuring
            transparency and accessibility for all registered citizens of
            Nigeria.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center md:justify-start">
            {/* Conditional rendering for the primary call-to-action button */}
            {isLoggedIn ? (
              <Link
                to="/dashboard" // Link to dashboard if logged in
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-semibold text-base sm:text-lg shadow-lg transform hover:-translate-y-1 transition-all duration-300"
              >
                Go to Dashboard {/* Text for logged-in users */}
              </Link>
            ) : (
              <Link
                to="/register" // Link to register if not logged in
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-semibold text-base sm:text-lg shadow-lg transform hover:-translate-y-1 transition-all duration-300"
              >
                Register to Vote {/* Text for non-logged-in users */}
              </Link>
            )}

            {/* "Learn More" button remains consistent */}
            <Link
              to="/learn-more"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-semibold text-base sm:text-lg shadow-lg transform hover:-translate-y-1 transition-all duration-300"
            >
              Learn More
            </Link>
          </div>
        </div>
        <div className="md:w-1/2 flex justify-center items-center mt-8 md:mt-0">
          {/* Hero image with responsive sizing and styling */}
          <img
            src={heroImg}
            alt="People casting votes" // Alt text for accessibility
            className="rounded-xl shadow-xl w-full max-w-sm md:max-w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
