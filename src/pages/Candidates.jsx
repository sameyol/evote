import React from "react";
import { useParams, Link } from "react-router-dom";
import { candidatesData } from "../data";
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa";

const Candidates = () => {
  const { id } = useParams();

  // Combine all candidates into one array
  const allCandidates = [
    ...candidatesData.Presidential,
    ...candidatesData.Senatorial,
    ...candidatesData.Gubernatorial,
  ];

  const candidate = allCandidates.find((c) => c.id.toString() === id);

  if (!candidate) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold text-red-600">Candidate Not Found</h2>
        <Link
          to="/"
          className="text-blue-600 hover:underline mt-4 inline-block"
        >
          Go back
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      className="max-w-4xl mx-auto my-10 px-6 sm:px-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <Link
        to="/candidates-list"
        className="flex items-center gap-2 text-blue-600 hover:underline mb-4"
      >
        <FaArrowLeft size={18} />
        Back to Dashboard
      </Link>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border dark:border-gray-700">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <motion.img
            src={candidate.img}
            alt={candidate.fullName}
            className="w-40 h-40 rounded-full object-fill border-4 border-blue-500 shadow-md"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://placehold.co/160x160/cccccc/333333?text=No+Image`;
            }}
          />
          <div className="flex-1">
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
              {candidate.fullName}
            </h1>
            <div className="flex items-center gap-3 mt-2">
              <img
                src={candidate.partyLogo}
                alt={candidate.partyName}
                className="w-10 h-10 rounded-full object-cover border-2 border-blue-300"
              />
              <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                {candidate.partyName}
              </p>
            </div>
            {candidate.bio && (
              <p className="mt-4 text-gray-600 dark:text-gray-400 italic">
                "{candidate.bio}"
              </p>
            )}
          </div>
        </div>

        {/* Additional Details */}
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-2 text-gray-800 dark:text-gray-200">
            Candidate Details
          </h2>
          <ul className="text-gray-700 dark:text-gray-300 space-y-1">
            <li>
              <strong>Position:</strong> {candidate.role || "N/A"}
            </li>
            <li>
              <strong>Age:</strong> {candidate.age || "Unknown"}
            </li>
            <li>
              <strong>Experience:</strong>{" "}
              {candidate.experience || "Not specified"}
            </li>
            <li>
              <strong>Education:</strong> {candidate.education || "Unknown"}
            </li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

export default Candidates;
