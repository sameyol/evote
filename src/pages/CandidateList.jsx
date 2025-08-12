import React from "react";
import { Link } from "react-router-dom";
import { candidatesData } from "../data";
import { motion } from "framer-motion";

const CandidateSection = ({ title, candidates }) => (
  <section>
    <h2 className="text-2xl font-bold mb-4">{title}</h2>
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {candidates.map((candidate, index) => (
        <motion.li
          key={candidate.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="border border-gray-200 rounded-xl p-4 shadow-sm bg-gray-50 hover:shadow-md transition-shadow duration-200 dark:bg-gray-700 dark:border-gray-600"
        >
          <Link
            to={`/candidate/${candidate.id}`}
            className="flex items-center space-x-4"
          >
            <motion.img
              src={candidate.img}
              alt={candidate.fullName}
              className="w-20 h-20 rounded-full object-fill border-4 border-blue-400 shadow-md"
              whileHover={{ scale: 1.05 }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://placehold.co/80x80/cccccc/333333?text=No+Image`;
              }}
            />
            <div>
              <h3 className="font-extrabold text-xl text-gray-900 dark:text-white">
                {candidate.fullName}
              </h3>
              <p className="text-gray-600 text-base dark:text-gray-300 flex gap-3 items-center">
                <img
                  src={candidate.partyLogo}
                  alt={candidate.partyName}
                  className="w-10 h-10 rounded-full object-cover border-4 border-blue-200 shadow-md"
                />
                <span className="font-medium">{candidate.partyName}</span>
              </p>
              {candidate.bio && (
                <p className="text-gray-500 text-sm italic mt-1 dark:text-gray-400">
                  "{candidate.bio}"
                </p>
              )}
            </div>
          </Link>
        </motion.li>
      ))}
    </ul>
  </section>
);

const CandidateList = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="my-5 px-6 sm:px-12"
    >
      <header className="text-center mb-8">
        <motion.h1
          className="text-4xl font-extrabold text-blue-600 mb-2 dark:text-blue-400"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          Election Dashboard
        </motion.h1>
        <motion.p
          className="text-lg"
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          View candidates for the upcoming elections.
        </motion.p>
      </header>
      <main className="flex flex-col gap-12">
        <CandidateSection
          title="General Presidential Election 2024 Candidates"
          candidates={candidatesData.Presidential}
        />
        <CandidateSection
          title="General Senatorial Election 2024 Candidates"
          candidates={candidatesData.Senatorial}
        />
        <CandidateSection
          title="General Gubernatorial Election 2024 Candidates"
          candidates={candidatesData.Gubernatorial}
        />
      </main>
    </motion.div>
  );
};

export default CandidateList;
