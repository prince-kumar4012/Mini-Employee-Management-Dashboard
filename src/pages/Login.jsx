import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#eef3ff] px-4">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-center text-blue-600">
          GenkaiX
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Employee Management Dashboard
        </p>

        <form onSubmit={handleLogin}>
          <div className="mb-4 relative">
            <FaUser className="absolute top-4 left-4 text-gray-400" />

            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-xl py-3 pl-12 outline-none focus:border-blue-500"
            />
          </div>

          <div className="mb-6 relative">
            <FaLock className="absolute top-4 left-4 text-gray-400" />

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-xl py-3 pl-12 outline-none focus:border-blue-500"
            />
          </div>

          <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
