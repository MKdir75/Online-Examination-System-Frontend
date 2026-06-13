import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="font-bold">Online Exam System</h1>
      <div>
        <Link to="/register" className="px-2">Register</Link>
        <Link to="/login" className="px-2">Login</Link>
        <Link to="/dashboard" className="px-2">Dashboard</Link>
      </div>
    </nav>
  );
}

