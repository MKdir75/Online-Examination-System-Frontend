import { useEffect, useState, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";

export default function Result() {
  const [results, setResults] = useState([]);
  const { user } = useContext(AuthContext); 

  useEffect(() => {
    const fetchResults = async () => {
      try {
        if (user?.id) {
          const res = await api.get(`/results/user/${user.id}`);
          setResults(res.data);
        }
      } catch (err) {
        console.error("Error fetching results:", err);
      }
    };
    fetchResults();
  }, [user]);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Exam Results</h2>

      {results.length > 0 ? (
        <table className="table-auto w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-4 py-2">Exam ID</th>
              <th className="border px-4 py-2">Exam Title</th>
              <th className="border px-4 py-2">Score</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, index) => (
              <tr key={index}>
                <td className="border px-4 py-2">{r.exam?.id || r.examId}</td>
                <td className="border px-4 py-2">{r.exam?.title || "N/A"}</td>
                <td className="border px-4 py-2">{r.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-gray-600">No results available yet.</p>
      )}
    </div>
  );
}
