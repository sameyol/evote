// src/pages/Dashboard.jsx

import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { auth } = useAuth();
  const [candidates, setCandidates] = useState([]);
  const [voted, setVoted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchCandidates = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/vote/candidates`);
      setCandidates(res.data);
      setVoted(auth?.user?.hasVoted);
    } catch (err) {
      console.error("Error fetching candidates:", err);
    } finally {
      setLoading(false);
    }
  };

  const vote = async (id) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/vote/vote`,
        { candidateId: id },
        {
          headers: {
            Authorization: `Bearer ${auth.token}`,
          },
        }
      );
      setMessage(res.data.msg);
      setVoted(true);
    } catch (err) {
      setMessage(err.response?.data?.msg || "Voting failed");
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  return (
    <div className="max-w-3xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6">Vote for Your Preferred Candidate</h2>

      {loading ? (
        <p>Loading candidates...</p>
      ) : (
        <div className="grid gap-4">
          {candidates.map((c) => (
            <div key={c._id} className="border p-4 rounded shadow-md bg-white">
              <h3 className="text-xl font-semibold">{c.name}</h3>
              <p className="text-sm text-gray-600">Position: {c.position}</p>
              {c.party && <p className="text-sm text-gray-600">Party: {c.party}</p>}

              {!voted ? (
                <button
                  onClick={() => vote(c._id)}
                  className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Vote
                </button>
              ) : (
                <p className="text-green-600 mt-2 font-medium">Voting closed. You already voted.</p>
              )}
            </div>
          ))}
        </div>
      )}

      {message && <p className="mt-4 text-center text-blue-600 font-semibold">{message}</p>}
    </div>
  );
}
