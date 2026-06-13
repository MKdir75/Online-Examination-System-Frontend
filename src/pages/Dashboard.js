import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">Dashboard</h2>
      <Link to="/create-exam/10" className="block mt-4 text-blue-600">Start Java Spring Quiz</Link>
      <Link to="/result" className="block mt-2 text-blue-600">View Results</Link>
    </div>
  );
}
