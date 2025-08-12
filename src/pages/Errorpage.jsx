import React from "react";
import { FaExclamationTriangle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center px-4">
      <div className="text-red-500 text-6xl mb-4 animate-bounce">
        <FaExclamationTriangle />
      </div>
      <h1 className="text-4xl font-bold text-gray-800 mb-2">
        Oops! Page Not Found
      </h1>
      <p className="text-gray-600 text-center mb-6 max-w-md">
        The page you're looking for might have been removed or is temporarily
        unavailable.
      </p>
      <button
        onClick={() => navigate(-1)}
        className="bg-blue-600 cursor-pointer text-white px-6 py-2 rounded-xl shadow hover:bg-blue-700 transition duration-300"
      >
        Go Back
      </button>
    </div>
  );
};

export default ErrorPage;
